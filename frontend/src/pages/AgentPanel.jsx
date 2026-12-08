export default function AgentPanel() {
  return (
    <section className="page-container">
      <div className="page-header">
        <h1>Agent Panel - Parcel Status Updates</h1>
        <p className="subtitle">
          Update shipment milestones, assign transit hubs, and mark deliveries complete.
        </p>
      </div>

      <div className="card placeholder-card">
        <h2>Agent Queue</h2>
        <p>
          Active parcels awaiting status updates will appear here once connected to the API.
        </p>
      </div>
    </section>
  );
}
