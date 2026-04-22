import type { Lead } from "../../types/Lead";
import { useDispatch } from "react-redux";
import { updateStatus } from "./leadsSlice";

export const LeadCard = ({ lead }: { lead: Lead }) => {
  const dispatch = useDispatch();

  return (
    <div style={{ border: "1px solid #ccc", margin: 8, padding: 8 }}>
      <h3>{lead.name}</h3>
      <p>{lead.email}</p>
      <p>Status: {lead.status}</p>
      <p>{lead.lastActivity}</p>

      <select
        value={lead.status}
        onChange={(e) =>
          dispatch(
            updateStatus({ id: lead.id, status: e.target.value })
          )
        }
      >
        <option>New</option>
        <option>Contacted</option>
        <option>Closed</option>
      </select>
    </div>
  );
};