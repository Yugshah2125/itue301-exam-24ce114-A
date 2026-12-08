import { useEffect, useState } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function BookParcelPage() {
  const { token } = useAuth();

  const [hubs, setHubs] = useState([]);
  const [hubsLoading, setHubsLoading] = useState(true);
  const [hubsError, setHubsError] = useState('');

  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');

  const [submitting, setSubmitting] = useState(false);
  const [trackingId, setTrackingId] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isMounted = true;

    const fetchHubs = async () => {
      setHubsLoading(true);
      setHubsError('');
      try {
        const res = await client.get('/hubs');
        if (!isMounted) return;
        const list = Array.isArray(res.data) ? res.data : res.data?.hubs ?? [];
        setHubs(list);
      } catch (err) {
        if (!isMounted) return;
        setHubsError(
          err.response?.data?.message || 'Unable to load origin hubs. Please try again.'
        );
      } finally {
        if (isMounted) {
          setHubsLoading(false);
        }
      }
    };

    fetchHubs();

    return () => {
      isMounted = false;
    };
  }, []);

  const estimate = Math.round(
    (50 + 20 * Number(weightKg || 0)) * (serviceType === 'express' ? 1.5 : 1)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTrackingId('');
    setErrorMessage('');
    setSubmitting(true);

    try {
      const res = await client.post(
        '/parcels',
        {
          originHubId,
          destinationCity,
          weightKg: Number(weightKg),
          serviceType,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const createdTrackingId =
        res.data?.trackingId ?? res.data?.parcel?.trackingId ?? '';
      setTrackingId(createdTrackingId);
      setOriginHubId('');
      setDestinationCity('');
      setWeightKg('');
      setServiceType('standard');
    } catch (err) {
      setErrorMessage(
        err.response?.data?.message ||
          err.message ||
          'Unable to book parcel. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-container">
      <div className="card form-card booking-card">
        <h1>Book a Parcel</h1>
        <p className="subtitle">
          Enter shipment details to get an instant rate estimate and book your courier.
        </p>

        <form onSubmit={handleSubmit} className="form-stack">
          <div className="form-group">
            <label htmlFor="originHubId">Origin Hub</label>
            <select
              id="originHubId"
              value={originHubId}
              onChange={(e) => setOriginHubId(e.target.value)}
              disabled={hubsLoading}
              required
            >
              <option value="">
                {hubsLoading ? 'Loading hubs...' : 'Select an origin hub'}
              </option>
              {hubs.map((hub) => {
                const hubId = hub._id ?? hub.id;
                const isOperational = hub.isOperational !== false;
                return (
                  <option key={hubId} value={hubId} disabled={!isOperational}>
                    {hub.name} — {hub.city}
                    {!isOperational ? ' (Non-operational)' : ''}
                  </option>
                );
              })}
            </select>
            {hubsError && (
              <p className="error-banner" role="alert">
                {hubsError}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="destinationCity">Destination City</label>
            <input
              id="destinationCity"
              type="text"
              value={destinationCity}
              onChange={(e) => setDestinationCity(e.target.value)}
              placeholder="e.g., Pune"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="weightKg">Weight (kg)</label>
            <input
              id="weightKg"
              type="number"
              min="0.1"
              step="0.1"
              value={weightKg}
              onChange={(e) => setWeightKg(e.target.value)}
              placeholder="e.g., 2.5"
              required
            />
          </div>

          <div className="form-group">
            <label id="serviceTypeLabel">Service Type</label>
            <div
              className="service-options"
              role="radiogroup"
              aria-labelledby="serviceTypeLabel"
            >
              <button
                type="button"
                role="radio"
                aria-checked={serviceType === 'standard'}
                className={`service-card${serviceType === 'standard' ? ' active' : ''}`}
                onClick={() => setServiceType('standard')}
              >
                <div className="service-card-top">
                  <span className="service-card-title">Standard</span>
                  <span className="service-card-rate">1x rate</span>
                </div>
                <span className="service-card-desc">Reliable 3–5 day delivery</span>
              </button>

              <button
                type="button"
                role="radio"
                aria-checked={serviceType === 'express'}
                className={`service-card${serviceType === 'express' ? ' active' : ''}`}
                onClick={() => setServiceType('express')}
              >
                <div className="service-card-top">
                  <span className="service-card-title">Express</span>
                  <span className="service-card-rate">1.5x rate</span>
                </div>
                <span className="service-card-desc">Priority next-day dispatch</span>
              </button>
            </div>
          </div>

          <div className="estimate-box">
            Estimated charge: <strong>₹{estimate}</strong>
          </div>

          {errorMessage && (
            <p className="error-banner" role="alert">
              {errorMessage}
            </p>
          )}

          {trackingId && (
            <p className="info-banner" role="status">
              Parcel booked successfully! Tracking ID: <strong>{trackingId}</strong>
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={submitting || hubsLoading}
          >
            {submitting ? 'Booking...' : 'Confirm Booking'}
          </button>
        </form>
      </div>
    </section>
  );
}
