import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import api from "../services/api";
import type {
  PaginationMeta,
  Station,
  StationPayload,
  StationQueryParams,
  StationStatus,
  StationSummary,
} from "../types/station";
import type { RootState } from "./store";

type FieldError = { field: string; message: string };

type StationsState = {
  items: Station[];
  summary: StationSummary;
  filters: StationQueryParams;
  pagination: PaginationMeta;
  listLoading: boolean;
  summaryLoading: boolean;
  formSubmitting: boolean;
  error: string | null;
  formErrors: FieldError[];
};

const initialState: StationsState = {
  items: [],
  summary: {
    total: 0,
    operational: 0,
    maintenance: 0,
    inactive: 0,
    lastUpdatedAt: new Date().toISOString(),
  },
  filters: {
    page: 1,
    limit: 6,
    search: "",
    status: "All",
  },
  pagination: {
    page: 1,
    limit: 6,
    total: 0,
    totalPages: 1,
  },
  listLoading: false,
  summaryLoading: false,
  formSubmitting: false,
  error: null,
  formErrors: [],
};

function readAxiosError(error: unknown): { message: string; errors: FieldError[] } {
  if (
    error &&
    typeof error === "object" &&
    "response" in error &&
    error.response &&
    typeof error.response === "object"
  ) {
    const data = (error.response as { data?: { message?: string; errors?: FieldError[] } }).data;
    return {
      message: data?.message ?? "Request failed",
      errors: data?.errors ?? [],
    };
  }
  return { message: "Request failed", errors: [] };
}

export const fetchStations = createAsyncThunk<
  { data: Station[]; pagination: PaginationMeta },
  void,
  { state: RootState; rejectValue: string }
>("stations/fetchStations", async (_, { getState, rejectWithValue }) => {
  try {
    const { filters } = getState().stations;
    const response = await api.get("/stations", {
      params: {
        ...filters,
        status: filters.status === "All" ? "" : filters.status,
      },
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(readAxiosError(error).message);
  }
});

export const fetchSummary = createAsyncThunk<
  StationSummary,
  void,
  { rejectValue: string }
>("stations/fetchSummary", async (_, { rejectWithValue }) => {
  try {
    const response = await api.get("/stations/summary");
    return response.data.data;
  } catch (error) {
    return rejectWithValue(readAxiosError(error).message);
  }
});

export const createStation = createAsyncThunk<
  Station,
  StationPayload,
  { rejectValue: { message: string; errors: FieldError[] } }
>("stations/createStation", async (payload, { rejectWithValue }) => {
  try {
    const response = await api.post("/stations", payload);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(readAxiosError(error));
  }
});

export const updateStation = createAsyncThunk<
  Station,
  { id: number; payload: StationPayload },
  { rejectValue: { message: string; errors: FieldError[] } }
>("stations/updateStation", async ({ id, payload }, { rejectWithValue }) => {
  try {
    const response = await api.put(`/stations/${id}`, payload);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(readAxiosError(error));
  }
});

export const deleteStation = createAsyncThunk<number, number, { rejectValue: string }>(
  "stations/deleteStation",
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/stations/${id}`);
      return id;
    } catch (error) {
      return rejectWithValue(readAxiosError(error).message);
    }
  },
);

const stationSlice = createSlice({
  name: "stations",
  initialState,
  reducers: {
    setSearch(state, action: PayloadAction<string>) {
      state.filters.search = action.payload;
      state.filters.page = 1;
    },
    setStatusFilter(state, action: PayloadAction<StationStatus>) {
      state.filters.status = action.payload;
      state.filters.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },
    clearFormErrors(state) {
      state.formErrors = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchStations.pending, (state) => {
        state.listLoading = true;
        state.error = null;
      })
      .addCase(fetchStations.fulfilled, (state, action) => {
        state.listLoading = false;
        state.items = action.payload.data;
        state.pagination = action.payload.pagination;
      })
      .addCase(fetchStations.rejected, (state, action) => {
        state.listLoading = false;
        state.error = action.payload ?? "Unable to load stations";
      })
      .addCase(fetchSummary.pending, (state) => {
        state.summaryLoading = true;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summaryLoading = false;
        state.summary = action.payload;
      })
      .addCase(fetchSummary.rejected, (state) => {
        state.summaryLoading = false;
      })
      .addCase(createStation.pending, (state) => {
        state.formSubmitting = true;
        state.formErrors = [];
        state.error = null;
      })
      .addCase(createStation.fulfilled, (state) => {
        state.formSubmitting = false;
      })
      .addCase(createStation.rejected, (state, action) => {
        state.formSubmitting = false;
        state.error = action.payload?.message ?? "Unable to create station";
        state.formErrors = action.payload?.errors ?? [];
      })
      .addCase(updateStation.pending, (state) => {
        state.formSubmitting = true;
        state.formErrors = [];
        state.error = null;
      })
      .addCase(updateStation.fulfilled, (state) => {
        state.formSubmitting = false;
      })
      .addCase(updateStation.rejected, (state, action) => {
        state.formSubmitting = false;
        state.error = action.payload?.message ?? "Unable to update station";
        state.formErrors = action.payload?.errors ?? [];
      })
      .addCase(deleteStation.pending, (state) => {
        state.error = null;
      })
      .addCase(deleteStation.rejected, (state, action) => {
        state.error = action.payload ?? "Unable to delete station";
      });
  },
});

export const { setSearch, setStatusFilter, setPage, clearFormErrors } = stationSlice.actions;

export default stationSlice.reducer;
