import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Lead } from "../../types/Lead";
import { fetchLeads } from "../../services/api";

type LeadsState = {
  leads: Lead[];
  loading: boolean;
  error: string | null;
};

const initialState: LeadsState = {
  leads: [],
  loading: false,
  error: null,
};

export const loadLeads = createAsyncThunk("leads/load", async () => {
  return await fetchLeads();
});

const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const lead = state.leads.find((l) => l.id === id);
      if (lead) lead.status = status;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadLeads.pending, (state) => {
        state.loading = true;
      })
      .addCase(loadLeads.fulfilled, (state, action) => {
        state.loading = false;
        state.leads = action.payload;
      })
      .addCase(loadLeads.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to load leads";
      });
  },
});

export const { updateStatus } = leadsSlice.actions;
export default leadsSlice.reducer;