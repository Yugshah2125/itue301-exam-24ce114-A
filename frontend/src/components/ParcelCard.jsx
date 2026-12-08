const STATUS_COLORS = {
  booked: { bg: '#dbeafe', text: '#1d4ed8', border: '#93c5fd' },
  'in-transit': { bg: '#ffedd5', text: '#c2410c', border: '#fdba74' },
  'out-for-delivery': { bg: '#f3e8ff', text: '#7e22ce', border: '#d8b4fe' },
  delivered: { bg: '#dcfce7', text: '#15803d', border: '#86efac' },
  cancelled: { bg: '#f3f4f6', text: '#4b5563', border: '#d1d5db' },
};

const DEFAULT_STATUS_COLOR = {
  bg: '#f3f4f6',
  text: '#374151',
  border: '#d1d5db',
};

export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const statusStyle = STATUS_COLORS[status] || DEFAULT_STATUS_COLOR;

  return (
    <article className="parcel-card">
      <div className="parcel-card-header">
        <div className="parcel-id-group">
          <span className="parcel-label">Tracking ID</span>
          <strong className="parcel-tracking-id">{trackingId}</strong>
        </div>

        <div className="parcel-badges">
          {serviceType === 'express' && (
            <span className="badge badge-express">EXPRESS</span>
          )}
          <span
            className="status-pill"
            style={{
              backgroundColor: statusStyle.bg,
              color: statusStyle.text,
              borderColor: statusStyle.border,
            }}
          >
            {status}
          </span>
        </div>
      </div>

      <div className="parcel-card-body">
        <div className="parcel-detail">
          <span className="parcel-label">Destination</span>
          <span className="parcel-value">{destinationCity}</span>
        </div>
        <div className="parcel-detail">
          <span className="parcel-label">Weight</span>
          <span className="parcel-value">{weightKg} kg</span>
        </div>
        <div className="parcel-detail">
          <span className="parcel-label">Service</span>
          <span className="parcel-value parcel-capitalize">{serviceType}</span>
        </div>
        <div className="parcel-detail">
          <span className="parcel-label">Charge</span>
          <span className="parcel-value parcel-charge">₹{charge}</span>
        </div>
      </div>

      {status === 'booked' && (
        <div className="parcel-card-footer">
          <button
            type="button"
            className="btn btn-danger btn-sm"
            onClick={() => onCancel && onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
