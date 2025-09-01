import { getDashboardData } from "@/lib/mock";

export function SpeciesPerformance() {
	const { speciesPerf } = getDashboardData();
	return (
		<div className="overflow-hidden rounded-lg border">
			<table className="w-full text-sm">
				<thead className="bg-muted">
					<tr>
						<th className="px-3 py-2 text-left font-medium">Species</th>
						<th className="px-3 py-2 text-right font-medium">Survivors</th>
						<th className="px-3 py-2 text-right font-medium">Avg Wt (g)</th>
						<th className="px-3 py-2 text-right font-medium">Biomass (kg)</th>
						<th className="px-3 py-2 text-right font-medium">Mortality %</th>
					</tr>
				</thead>
				<tbody>
					{speciesPerf.map((s) => (
						<tr key={s.species} className="border-t">
							<td className="px-3 py-2">{s.species}</td>
							<td className="px-3 py-2 text-right">{s.survivors.toLocaleString()}</td>
							<td className="px-3 py-2 text-right">{s.avgWeightG.toFixed(0)}</td>
							<td className="px-3 py-2 text-right">{s.biomassKg.toLocaleString()}</td>
							<td className="px-3 py-2 text-right">{s.mortalityPct.toFixed(1)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}