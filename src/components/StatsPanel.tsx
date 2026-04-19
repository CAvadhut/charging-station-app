import type { StationSummary } from "../types/station";

type StatsPanelProps = {
  summary: StationSummary;
  isRefreshing: boolean;
};

const StatsPanel = ({ summary, isRefreshing }: StatsPanelProps) => {
  const total = Number.isFinite(summary.total) ? summary.total : 0;
  const operational = Number.isFinite(summary.operational) ? summary.operational : 0;
  const maintenance = Number.isFinite(summary.maintenance) ? summary.maintenance : 0;
  const inactive = Number.isFinite(summary.inactive) ? summary.inactive : 0;

  return (
    <section className="stats-panel">
      <div className="stats-panel__header">
        <div>
          <p className="stats-panel__eyebrow">Live Summary</p>
          <h2 className="stats-panel__heading">Charging network health</h2>
        </div>
        <div className="stats-panel__refresh">
          <span className={`stats-panel__dot${isRefreshing ? " stats-panel__dot--pulse" : ""}`} />
          Refreshes every second
        </div>
      </div>

      <div className="stats-panel__grid">
        <div className="stats-panel__card stats-panel__card--total">
          <p className="stats-panel__label">Total Stations</p>
          <p className="stats-panel__value stats-panel__value--total">{total}</p>
        </div>
        <div className="stats-panel__card">
          <p className="stats-panel__label">Operational</p>
          <p className="stats-panel__value stats-panel__value--operational">{operational}</p>
        </div>
        <div className="stats-panel__card">
          <p className="stats-panel__label">Maintenance</p>
          <p className="stats-panel__value stats-panel__value--maintenance">{maintenance}</p>
        </div>
        <div className="stats-panel__card">
          <p className="stats-panel__label">Inactive</p>
          <p className="stats-panel__value stats-panel__value--inactive">{inactive}</p>
        </div>
      </div>

      <p className="stats-panel__footer">
        Last backend update: {new Date(summary.lastUpdatedAt).toLocaleString()}
      </p>
    </section>
  );
};

export default StatsPanel;
