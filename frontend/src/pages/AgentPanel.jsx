export default function AgentPanel() {
  return (
    <section className="page-container">
      <div className="page-header">
        <h1>Agent Panel - Parcel Status Updates</h1>
        <p className="subtitle">
          Update shipment milestones, assign transit hubs, and mark deliveries complete.
        </p>
      </div>

      <div className="card agent-queue-card">
        <div className="agent-queue-header">
          <h2>Agent Queue</h2>
          <span className="agent-queue-badge">Operations</span>
        </div>
        <div className="agent-queue-empty">
          Active parcels awaiting status updates will appear here once connected to the API.
        </div>
      </div>
    </section>
  );
}
