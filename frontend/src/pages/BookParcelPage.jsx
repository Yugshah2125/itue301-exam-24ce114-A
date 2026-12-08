import { useState } from 'react';

const PLACEHOLDER_HUBS = [
  { id: 'hub-bom', name: 'Mumbai Central Hub' },
  { id: 'hub-del', name: 'Delhi NCR Hub' },
  { id: 'hub-blr', name: 'Bengaluru Tech Park Hub' },
];

export default function BookParcelPage() {
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');
  const [statusMessage, setStatusMessage] = useState('');

  const estimate = Math.round(
    (50 + 20 * Number(weightKg || 0)) * (serviceType === 'express' ? 1.5 : 1)
  );

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatusMessage('Parcel booking form submitted (ready for API wiring).');
  };

  return (
    <section className="page-container">
      <div className="card form-card">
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
              required
            >
              <option value="">Select an origin hub</option>
              {PLACEHOLDER_HUBS.map((hub) => (
                <option key={hub.id} value={hub.id}>
                  {hub.name}
                </option>
              ))}
            </select>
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
            <label htmlFor="serviceType">Service Type</label>
            <select
              id="serviceType"
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="standard">Standard</option>
              <option value="express">Express (1.5x)</option>
            </select>
          </div>

          <div className="estimate-box">
            Estimated charge: <strong>₹{estimate}</strong>
          </div>

          {statusMessage && (
            <p className="info-banner" role="status">
              {statusMessage}
            </p>
          )}

          <button type="submit" className="btn btn-primary btn-full">
            Confirm Booking
          </button>
        </form>
      </div>
    </section>
  );
}
