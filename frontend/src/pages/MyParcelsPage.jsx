export default function MyParcelsPage() {
  return (
    <section className="page-container">
      <div className="page-header">
        <h1>My Parcels</h1>
        <p className="subtitle">
          Track your booked shipments, view delivery status, and manage cancellations.
        </p>
      </div>

      <div className="card placeholder-card">
        <h2>No parcels loaded yet</h2>
        <p>
          Your booked parcels will appear here once connected to the SwiftParcel API.
        </p>
      </div>
    </section>
  );
}
