export function Topbar() {
	return (
		<header className="flex items-center justify-between border-b bg-white px-4 py-3">
			<h1 className="text-lg font-semibold">Dashboard</h1>
			<div className="flex items-center gap-2 text-sm text-muted-foreground">
				<span>Season: 2025</span>
				<span className="hidden sm:inline">|</span>
				<span>Ponds: 4</span>
			</div>
		</header>
	);
}