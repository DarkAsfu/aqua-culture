import { DashboardData } from "./types";
import { getDashboardData } from "./mock";

export async function fetchDashboardData(): Promise<DashboardData> {
	// Later: if process.env.NEXT_PUBLIC_API_URL present, fetch from real API
	// For now, return mock synchronously
	return getDashboardData();
}