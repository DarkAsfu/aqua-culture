import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
	{ href: "/dashboard", label: "Dashboard" },
	{ href: "/ponds", label: "Ponds" },
	{ href: "/expenses", label: "Expenses" },
	{ href: "/revenue", label: "Revenue" },
	{ href: "/advisories", label: "Advisories" },
];

export function Sidebar() {
	const pathname = typeof window !== "undefined" ? window.location.pathname : "/";
	return (
		<aside className="hidden w-64 flex-none border-r bg-white p-4 md:block">
			<div className="mb-6 text-lg font-semibold">Aquaculture</div>
			<nav className="grid gap-1">
				{items.map((item) => {
					const active = pathname.startsWith(item.href);
					return (
						<Link
							key={item.href}
							href={item.href}
							className={`rounded-md px-3 py-2 text-sm ${active ? "bg-primary text-white" : "hover:bg-muted"}`}
						>
							{item.label}
						</Link>
					);
				})}
			</nav>
		</aside>
	);
}