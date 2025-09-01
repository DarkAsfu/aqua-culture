import { KpiCards } from "@/components/dashboard/KpiCards";
import { AdvisoriesTable } from "@/components/dashboard/AdvisoriesTable";
import { SpeciesPerformance } from "@/components/dashboard/SpeciesPerformance";
import { Charts } from "@/components/dashboard/Charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function DashboardPage() {
	return (
		<div className="grid gap-6">
			<KpiCards />
			<Charts />
			<div className="grid gap-6 md:grid-cols-2">
				<Card>
					<CardHeader>
						<CardTitle>Recent Advisories</CardTitle>
					</CardHeader>
					<CardContent>
						<AdvisoriesTable />
					</CardContent>
				</Card>
				<Card>
					<CardHeader>
						<CardTitle>Species Performance</CardTitle>
					</CardHeader>
					<CardContent>
						<SpeciesPerformance />
					</CardContent>
				</Card>
			</div>
		</div>
	);
}