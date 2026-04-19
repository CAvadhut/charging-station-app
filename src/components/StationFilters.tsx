import { stationStatuses, type StationStatus } from "../types/station";

type StationFiltersProps = {
  search: string;
  status: StationStatus;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: StationStatus) => void;
  onCreate: () => void;
};

const StationFilters = ({
  search,
  status,
  onSearchChange,
  onStatusChange,
  onCreate,
}: StationFiltersProps) => {
  return (
    <div className="filters">
      <input
        className="filters__input"
        type="text"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search by station name or location"
      />

      <select
        className="filters__select"
        value={status}
        onChange={(e) => onStatusChange(e.target.value as StationStatus)}
      >
        {stationStatuses.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <button className="filters__button" type="button" onClick={onCreate}>
        Add Station
      </button>
    </div>
  );
};

export default StationFilters;
