import { configureStore } from "@reduxjs/toolkit"; //wrapper around basic createStore but auto set up with right defaults (add thunk middleware, dev checks to catch things)
import leadsReducer from "../features/leads/leadsSlice";
import { useSelector, type TypedUseSelectorHook } from "react-redux";

// fake redux store; global brain
export const store = configureStore({
  reducer: {
    leads: leadsReducer,
  },
});

//could be broken out into a hooks.ts file..
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export type RootState = ReturnType<typeof store.getState>; //if we add more slice reducers to our store, this type updates automatically
export type AppDispatch = typeof store.dispatch; // taking store displatch and exporting the type as something we can use
