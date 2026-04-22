export type Lead = {
  id: number;
  name: string;
  email: string;
  status: "New" | "Contacted" | "Closed";
  lastActivity: string;
};