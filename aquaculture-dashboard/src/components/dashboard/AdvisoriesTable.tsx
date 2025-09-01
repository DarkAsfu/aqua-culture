import { getDashboardData } from "@/lib/mock";
import { Badge } from "@/components/ui/badge";

export function AdvisoriesTable() {
	const { advisories, ponds } = getDashboardData();
	return (
		<div className="overflow-hidden rounded-lg border">
			<table className="w-full text-sm">
				<thead className="bg-muted">
					<tr>
						<th className="px-3 py-2 text-left font-medium">Date</th>
						<th className="px-3 py-2 text-left font-medium">Pond</th>
						<th className="px-3 py-2 text-left font-medium">Severity</th>
						<th className="px-3 py-2 text-left font-medium">Message</th>
					</tr>
				</thead>
				<tbody>
					{advisories.map((a) => {
						const pond = ponds.find((p) => p.id === a.pondId)!;
						return (
							<tr key={a.id} className="border-t">
								<td className="px-3 py-2">{new Date(a.date).toLocaleString()}</td>
								<td className="px-3 py-2">{pond.name}</td>
								<td className="px-3 py-2">
									<Badge variant={a.severity === "danger" ? "danger" : a.severity === "warning" ? "warning" : "default"}>{a.severity}</Badge>
								</td>
								<td className="px-3 py-2">{a.message}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}