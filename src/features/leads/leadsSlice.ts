import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { Lead } from "../../types/Lead";
import { fetchLeads } from "../../services/api";

//Ducks/Dux pattern 
//slice file represents logic for 1 slice of data

//To create slices with Redux toolkits and TypeScript, you define an init state/type.. define state reducers, use payload action type to use what's inside the action.payload field

//type of state
type LeadsState = {
  leads: Lead[];
  loading: boolean;
  error: string | null;
};

//initial value
const initialState: LeadsState = {
  leads: [],
  loading: false,
  error: null,
};

// middleware that lets you accept function 
// and talks to store without knowing which store it should talk to
//handle pattern of dispatch. define 3 action types. pernding/fulfilled/rejected
export const loadLeads = createAsyncThunk("leads/load", async () => {
  return await fetchLeads();
});

//define payload logic
const leadsSlice = createSlice({
  name: "leads",
  initialState,
  reducers: {
    //emmer lib wraps state updates and track mutations. converts to safe immutable update .. under the hood
    updateStatus: (state, action) => {
      const { id, status } = action.payload;
      const lead = state.leads.find((l) => l.id === id);
      if (lead) lead.status = status;
    },
  },
  // handle pattern of dispatch. define 3 action types. 
  // pernding/fulfilled/rejected.. to deal with createAsyncThunk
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

//we call a redux slice, use leadSlice api, export reducer to handle cases
export const { updateStatus } = leadsSlice.actions;
export default leadsSlice.reducer;