"use client";

import { getDashboardData } from "@/lib/mock";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function Charts() {
	const { kpis, ponds } = getDashboardData();
	const data = kpis.map((k) => ({
		name: ponds.find((p) => p.id === k.pondId)?.name ?? k.pondId,
		biomassKg: k.biomassKg,
		feedUsedKg: k.feedUsedKg,
		expenses: k.expenses,
		revenue: k.revenue,
	}));

	return (
		<div className="grid gap-6 md:grid-cols-2">
			<Card>
				<CardHeader>
					<CardTitle>Biomass by Pond</CardTitle>
				</CardHeader>
				<CardContent style={{ height: 300 }}>
					<ResponsiveContainer width="100%" height="100%">
						<LineChart data={data} margin={{ left: 12, right: 12 }}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Tooltip />
							<Line type="monotone" dataKey="biomassKg" stroke="#2563eb" strokeWidth={2} />
						</LineChart>
					</ResponsiveContainer>
				</CardContent>
			</Card>
			<Card>
				<CardHeader>
					<CardTitle>Feed vs Biomass</CardTitle>
				</CardHeader>
				<CardContent style={{ height: 300 }}>
					<ResponsiveContainer width="100%" height="100%">
						<BarChart data={data} margin={{ left: 12, right: 12 }}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Tooltip />
							<Legend />
							<Bar dataKey="feedUsedKg" fill="#10b981" />
							<Bar dataKey="biomassKg" fill="#2563eb" />
						</BarChart>
					</ResponsiveContainer>
				</CardContent>
			</Card>
			<Card className="md:col-span-2">
				<CardHeader>
					<CardTitle>Expenses vs Revenue</CardTitle>
				</CardHeader>
				<CardContent style={{ height: 320 }}>
					<ResponsiveContainer width="100%" height="100%">
						<BarChart data={data} margin={{ left: 12, right: 12 }}>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Tooltip />
							<Legend />
							<Bar dataKey="expenses" fill="#ef4444" />
							<Bar dataKey="revenue" fill="#22c55e" />
						</BarChart>
					</ResponsiveContainer>
				</CardContent>
			</Card>
		</div>
	);
}