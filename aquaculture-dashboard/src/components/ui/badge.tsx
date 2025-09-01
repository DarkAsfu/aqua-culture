export function Badge({ children, variant = "default" }: { children: React.ReactNode; variant?: "default" | "warning" | "danger" | "success" }) {
	const styles: Record<string, string> = {
		default: "bg-secondary text-foreground",
		warning: "bg-yellow-100 text-yellow-800",
		danger: "bg-red-100 text-red-800",
		success: "bg-green-100 text-green-800",
	};
	return <span className={`inline-flex items-center rounded-md px-2 py-1 text-xs ${styles[variant]}`}>{children}</span>;
}