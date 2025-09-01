export type Species =
	| "Tilapia"
	| "Rui"
	| "Katla"
	| "Mrigal"
	| "Common Carp"
	| "Silver Carp"
	| "Grass Carp"
	| "Bighead"
	| "Local";

export interface Pond {
	id: string;
	name: string;
	areaDecimal: number;
	depthFt: number;
}

export interface PondKPI {
	pondId: string;
	survivors: number;
	mortalityToday: number;
	avgWeightG: number;
	biomassKg: number;
	loadPcsPerDecimal: number;
	loadKgPerDecimal: number;
	feedUsedKg: number;
	feedSacks: number;
	fcr: number;
	expenses: number;
	revenue: number;
	netProfit: number;
}

export interface Advisory {
	id: string;
	pondId: string;
	severity: "info" | "warning" | "danger";
	message: string;
	date: string;
}

export interface SpeciesPerformance {
	species: Species;
	survivors: number;
	avgWeightG: number;
	biomassKg: number;
	mortalityPct: number;
}

export interface DashboardData {
	ponds: Pond[];
	kpis: PondKPI[];
	advisories: Advisory[];
	speciesPerf: SpeciesPerformance[];
}