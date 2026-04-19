import type { Station } from "../types/station";

type StationCardProps = {
  station: Station;
  onEdit: (station: Station) => void;
  onDelete: (id: number) => void;
};

function statusBadgeClass(status: Station["status"]) {
  if (status === "Operational") {
    return "station-card__status station-card__status--operational";
  }
  if (status === "Maintenance") {
    return "station-card__status station-card__status--maintenance";
  }
  return "station-card__status station-card__status--inactive";
}

const StationCard = ({ station, onEdit, onDelete }: StationCardProps) => {
  return (
    <article className="station-card">
      <div className="station-card__image-wrap">
        <img className="station-card__image" src={station.imageUrl} alt={station.stationName} />
        <span className={statusBadgeClass(station.status)}>{station.status}</span>
      </div>

      <div className="station-card__body">
        <h3 className="station-card__name">{station.stationName}</h3>
        <p className="station-card__meta">{station.address}</p>
        <p className="station-card__meta">Pin Code: {station.pinCode}</p>

        <div className="station-card__details">
          <div className="station-card__detail">
            <p className="station-card__detail-label">Connector</p>
            <p className="station-card__detail-value">{station.connectorType}</p>
          </div>
          <div className="station-card__detail">
            <p className="station-card__detail-label">Updated</p>
            <p className="station-card__detail-value">
              {new Date(station.updatedAt).toLocaleTimeString()}
            </p>
          </div>
        </div>

        <a
          className="station-card__link"
          href={station.locationLink}
          target="_blank"
          rel="noreferrer"
        >
          Open location link
        </a>

        <div className="station-card__actions">
          <button
            type="button"
            className="station-card__btn station-card__btn--edit"
            onClick={() => onEdit(station)}
          >
            Edit
          </button>
          <button
            type="button"
            className="station-card__btn station-card__btn--delete"
            onClick={() => onDelete(station.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
};

export default StationCard;
