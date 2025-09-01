import { Advisory, DashboardData, Pond, PondKPI, SpeciesPerformance } from "./types";

const ponds: Pond[] = [
	{ id: "p1", name: "Pond 1", areaDecimal: 30, depthFt: 5 },
	{ id: "p2", name: "Pond 2", areaDecimal: 25, depthFt: 6 },
	{ id: "p3", name: "Pond 3", areaDecimal: 40, depthFt: 5 },
	{ id: "p4", name: "Pond 4", areaDecimal: 20, depthFt: 4 },
];

const kpis: PondKPI[] = [
	{
		pondId: "p1",
		survivors: 9200,
		mortalityToday: 25,
		avgWeightG: 180,
		biomassKg: 1656,
		loadPcsPerDecimal: 307,
		loadKgPerDecimal: 55.2,
		feedUsedKg: 48,
		feedSacks: 2,
		fcr: 1.45,
		expenses: 120000,
		revenue: 0,
		netProfit: -120000,
	},
	{
		pondId: "p2",
		survivors: 7600,
		mortalityToday: 5,
		avgWeightG: 200,
		biomassKg: 1520,
		loadPcsPerDecimal: 304,
		loadKgPerDecimal: 60.8,
		feedUsedKg: 42,
		feedSacks: 2,
		fcr: 1.35,
		expenses: 98000,
		revenue: 0,
		netProfit: -98000,
	},
	{
		pondId: "p3",
		survivors: 15000,
		mortalityToday: 50,
		avgWeightG: 160,
		biomassKg: 2400,
		loadPcsPerDecimal: 375,
		loadKgPerDecimal: 60,
		feedUsedKg: 60,
		feedSacks: 2,
		fcr: 1.55,
		expenses: 160000,
		revenue: 0,
		netProfit: -160000,
	},
	{
		pondId: "p4",
		survivors: 4800,
		mortalityToday: 0,
		avgWeightG: 220,
		biomassKg: 1056,
		loadPcsPerDecimal: 240,
		loadKgPerDecimal: 52.8,
		feedUsedKg: 28,
		feedSacks: 1,
		fcr: 1.28,
		expenses: 62000,
		revenue: 0,
		netProfit: -62000,
	},
];

const speciesPerf: SpeciesPerformance[] = [
	{ species: "Tilapia", survivors: 30000, avgWeightG: 185, biomassKg: 5550, mortalityPct: 7 },
	{ species: "Rui", survivors: 2100, avgWeightG: 250, biomassKg: 525, mortalityPct: 3 },
	{ species: "Silver Carp", survivors: 1800, avgWeightG: 400, biomassKg: 720, mortalityPct: 2 },
	{ species: "Grass Carp", survivors: 1200, avgWeightG: 600, biomassKg: 720, mortalityPct: 1.5 },
];

const advisories: Advisory[] = [
	{ id: "a1", pondId: "p1", severity: "warning", message: "DO < 4 mg/L: run aerators, reduce feed 30%", date: new Date().toISOString() },
	{ id: "a2", pondId: "p2", severity: "danger", message: "Ammonia > 0.02 ppm: apply zeolite & probiotics", date: new Date().toISOString() },
	{ id: "a3", pondId: "p3", severity: "warning", message: "High load > 70 kg/decimal: consider partial harvest", date: new Date().toISOString() },
];

export function getDashboardData(): DashboardData {
	return { ponds, kpis, advisories, speciesPerf };
}