// import { Lead } from "../types/Lead";
import type { Lead } from "../types/Lead";

export const fetchLeads = async (): Promise<Lead[]> => {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve([
        {
          id: 1,
          name: "John Doe",
          email: "john@test.com",
          status: "New",
          lastActivity: "Called 2 days ago",
        },
        {
          id: 2,
          name: "Jane Smith",
          email: "jane@test.com",
          status: "Contacted",
          lastActivity: "Emailed yesterday",
        },
      ]);
    }, 800)
  );
};