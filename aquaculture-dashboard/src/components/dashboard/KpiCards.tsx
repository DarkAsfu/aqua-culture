import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getDashboardData } from "@/lib/mock";

function formatNumber(n: number) {
	return Intl.NumberFormat().format(n);
}

export function KpiCards() {
	const { ponds, kpis } = getDashboardData();
	const totals = kpis.reduce(
		(acc, k) => {
			acc.survivors += k.survivors;
			acc.biomassKg += k.biomassKg;
			acc.feedUsedKg += k.feedUsedKg;
			acc.expenses += k.expenses;
			acc.revenue += k.revenue;
			acc.netProfit += k.netProfit;
			return acc;
		},
		{ survivors: 0, biomassKg: 0, feedUsedKg: 0, expenses: 0, revenue: 0, netProfit: 0 }
	);

	return (
		<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
			<Card>
				<CardHeader>
					<CardTitle>Total Survivors</CardTitle>
				</CardHeader>
				<CardContent className="text-2xl font-semibold">{formatNumber(totals.survivors)}</CardContent>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>Total Biomass (kg)</CardTitle>
				</CardHeader>
				<CardContent className="text-2xl font-semibold">{formatNumber(totals.biomassKg)}</CardContent>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>Feed Used (kg)</CardTitle>
				</CardHeader>
				<CardContent className="text-2xl font-semibold">{formatNumber(totals.feedUsedKg)}</CardContent>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>Net Profit</CardTitle>
				</CardHeader>
				<CardContent className="text-2xl font-semibold">৳ {formatNumber(totals.netProfit)}</CardContent>
			</Card>

			<div className="col-span-full grid gap-4 md:grid-cols-2 xl:grid-cols-4">
				{kpis.map((kpi) => {
					const pond = ponds.find((p) => p.id === kpi.pondId)!;
					return (
						<Card key={kpi.pondId}>
							<CardHeader>
								<CardTitle>{pond.name}</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-2 gap-2 text-sm">
									<div className="text-muted-foreground">Survivors</div>
									<div className="text-right font-medium">{formatNumber(kpi.survivors)}</div>
									<div className="text-muted-foreground">Biomass (kg)</div>
									<div className="text-right font-medium">{formatNumber(kpi.biomassKg)}</div>
									<div className="text-muted-foreground">Load (kg/decimal)</div>
									<div className="text-right font-medium">{kpi.loadKgPerDecimal.toFixed(1)}</div>
									<div className="text-muted-foreground">FCR</div>
									<div className="text-right font-medium">{kpi.fcr.toFixed(2)}</div>
								</div>
							</CardContent>
						</Card>
					);
				})}
			</div>
		</div>
	);
}