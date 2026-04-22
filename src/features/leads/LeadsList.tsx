import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../../app/store";
import { loadLeads } from "./leadsSlice";
import { LeadCard } from "./LeadCard";

export const LeadsList = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { leads, loading, error } = useSelector(
    (state: RootState) => state.leads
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