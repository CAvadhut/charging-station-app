import { useEffect, useState } from "react";
import LoadingSpinner from "../components/LoadingSpinner";
import Pagination from "../components/Pagination";
import StationCard from "../components/StationCard";
import StationFilters from "../components/StationFilters";
import StationFormModal from "../components/StationFormModal";
import StatsPanel from "../components/StatsPanel";
import { useAppDispatch, useAppSelector } from "../hooks";
import {
  clearFormErrors,
  createStation,
  deleteStation,
  fetchStations,
  fetchSummary,
  setPage,
  setSearch,
  setStatusFilter,
  updateStation,
} from "../redux/stationSlice";
import type { Station, StationPayload, StationStatus } from "../types/station";

const Dashboard = () => {
  const dispatch = useAppDispatch();
  const {
    items,
    summary,
    filters,
    pagination,
    listLoading,
    summaryLoading,
    formSubmitting,
    error,
    formErrors,
  } = useAppSelector((state) => state.stations);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStation, setEditingStation] = useState<Station | null>(null);

  const backendErrorMessages = formErrors.map((e) => e.message);

  useEffect(() => {
    void dispatch(fetchStations());
  }, [dispatch, filters.page, filters.search, filters.status]);

  useEffect(() => {
    void dispatch(fetchSummary());
    const id = window.setInterval(() => {
      void dispatch(fetchSummary());
    }, 1000);
    return () => window.clearInterval(id);
  }, [dispatch]);

  const openCreate = () => {
    dispatch(clearFormErrors());
    setEditingStation(null);
    setModalOpen(true);
  };

  const openEdit = (station: Station) => {
    dispatch(clearFormErrors());
    setEditingStation(station);
    setModalOpen(true);
  };

  const closeModal = () => {
    dispatch(clearFormErrors());
    setEditingStation(null);
    setModalOpen(false);
  };

  const saveStation = async (payload: StationPayload) => {
    const action = editingStation
      ? await dispatch(updateStation({ id: editingStation.id, payload }))
      : await dispatch(createStation(payload));

    if (createStation.fulfilled.match(action) || updateStation.fulfilled.match(action)) {
      closeModal();
      await Promise.all([dispatch(fetchStations()), dispatch(fetchSummary())]);
    }
  };

  const removeStation = async (id: number) => {
    if (!window.confirm("Delete this charging station?")) {
      return;
    }
    const action = await dispatch(deleteStation(id));
    if (deleteStation.fulfilled.match(action)) {
      await Promise.all([dispatch(fetchStations()), dispatch(fetchSummary())]);
    }
  };

  return (
    <main className="dashboard">
      <section>
        <p className="dashboard__eyebrow">Charging Station Management App</p>
        <h1 className="dashboard__title">Monitor and manage EV charging stations</h1>
        <p className="dashboard__subtitle">
          Search stations, filter by status, manage records, and watch live summary stats refresh
          every second.
        </p>
      </section>

      <StatsPanel summary={summary} isRefreshing={summaryLoading} />

      <StationFilters
        search={filters.search}
        status={filters.status}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onStatusChange={(value: StationStatus) => dispatch(setStatusFilter(value))}
        onCreate={openCreate}
      />

      {error ? <div className="dashboard__error">{error}</div> : null}

      {!listLoading ? (
        <p className="dashboard__count">
          {pagination.total} station{pagination.total === 1 ? "" : "s"} match your filters
        </p>
      ) : null}

      {listLoading ? (
        <LoadingSpinner />
      ) : (
        <section className="dashboard__grid">
          {items.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              onEdit={openEdit}
              onDelete={removeStation}
            />
          ))}
        </section>
      )}

      {!listLoading && items.length === 0 ? (
        <div className="dashboard__empty">No stations found for the current search and filter.</div>
      ) : null}

      <Pagination
        currentPage={pagination.page}
        totalPages={pagination.totalPages}
        onPageChange={(page) => dispatch(setPage(page))}
      />

      <StationFormModal
        isOpen={modalOpen}
        station={editingStation}
        isSubmitting={formSubmitting}
        backendErrors={backendErrorMessages}
        onClose={closeModal}
        onSubmit={saveStation}
      />
    </main>
  );
};

export default Dashboard;
