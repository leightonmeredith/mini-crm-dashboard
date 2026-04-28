import { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  type RootState,
  type AppDispatch,
  useAppSelector,
} from "../../app/store";
import { loadLeads } from "./leadsSlice";
import { LeadCard } from "./LeadCard";

export const LeadsList = () => {
  // useDispatch returns ref to dispatch fxn. A modern alt to mapDispatchProps in connect() HOC pattern
  const dispatch = useDispatch<AppDispatch>();

  //useSelector typically used alongside useDispatch to read data from Redux store
  //update.. changed useSelector to useAppSelector
  const { leads, loading, error } = useAppSelector(
    (state: RootState) => state.leads,
  );

  useEffect(() => {
    dispatch(loadLeads());
  }, [dispatch]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {leads.map((lead) => (
        <LeadCard key={lead.id} lead={lead} />
      ))}
    </div>
  );
};