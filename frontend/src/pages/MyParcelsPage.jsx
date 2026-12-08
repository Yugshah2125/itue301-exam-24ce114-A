import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import client from '../api/client';
import ParcelCard from '../components/ParcelCard';
import { useAuth } from '../context/AuthContext';

const STATUS_OPTIONS = [
  'All',
  'booked',
  'in-transit',
  'out-for-delivery',
  'delivered',
  'cancelled',
];

export default function MyParcelsPage() {
  const { token, logout } = useAuth();
  const navigate = useNavigate();

  const [parcels, setParcels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [cancelError, setCancelError] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    let isMounted = true;

    const fetchParcels = async () => {
      setLoading(true);
      setError('');
      try {
        const res = await client.get('/parcels/my', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        if (!isMounted) return;
        const list = Array.isArray(res.data) ? res.data : res.data?.parcels ?? [];
        setParcels(list);
      } catch (err) {
        if (!isMounted) return;
        if (err.response?.status === 401) {
          logout();
          navigate('/');
          return;
        }
        setError('Unable to load your parcels. Please try again.');
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchParcels();

    return () => {
      isMounted = false;
    };
  }, [token, logout, navigate]);

  const handleCancel = async (trackingId) => {
    const parcel = parcels.find((p) => p.trackingId === trackingId);
    if (!parcel) return;

    setCancelError('');
    try {
      const res = await client.patch(
        `/parcels/${parcel._id}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const updatedParcel = res.data?.parcel ?? res.data;
      setParcels((prev) =>
        prev.map((item) => (item._id === parcel._id ? updatedParcel : item))
      );
    } catch (err) {
      if (err.response?.status === 401) {
        logout();
        navigate('/');
        return;
      }
      setCancelError(
        err.response?.data?.message || 'Unable to cancel parcel. Please try again.'
      );
    }
  };

  const filteredParcels =
    statusFilter === 'All'
      ? parcels
      : parcels.filter((parcel) => parcel.status === statusFilter);

  return (
    <section className="page-container">
      <div className="page-header page-header-row">
        <div>
          <h1>My Parcels</h1>
          <p className="subtitle">
            Track your booked shipments, view delivery status, and manage cancellations.
          </p>
        </div>

        <div className="filter-bar">
          <label htmlFor="statusFilter">Filter by status</label>
          <select
            id="statusFilter"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      {cancelError && (
        <p className="error-banner" role="alert">
          {cancelError}
        </p>
      )}

      {loading ? (
        <div className="card placeholder-card" role="status">
          <p>Loading your parcels...</p>
        </div>
      ) : error ? (
        <div className="card placeholder-card">
          <p className="error-banner" role="alert">
            {error}
          </p>
        </div>
      ) : filteredParcels.length === 0 ? (
        <div className="card placeholder-card">
          <h2>No parcels found</h2>
          <p>
            {parcels.length === 0
              ? 'You have not booked any parcels yet.'
              : `No parcels match the "${statusFilter}" status filter.`}
          </p>
        </div>
      ) : (
        <div className="parcels-grid">
          {filteredParcels.map((parcel) => (
            <ParcelCard
              key={parcel._id ?? parcel.trackingId}
              trackingId={parcel.trackingId}
              destinationCity={parcel.destinationCity}
              weightKg={parcel.weightKg}
              serviceType={parcel.serviceType}
              status={parcel.status}
              charge={parcel.charge}
              onCancel={handleCancel}
            />
          ))}
        </div>
      )}
    </section>
  );
}
