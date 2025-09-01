import type { ReactNode } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";

export default function DashboardLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-screen">
			<Sidebar />
			<div className="flex min-h-screen w-full flex-1 flex-col">
				<Topbar />
				<main className="container py-6">{children}</main>
			</div>
		</div>
	);
}