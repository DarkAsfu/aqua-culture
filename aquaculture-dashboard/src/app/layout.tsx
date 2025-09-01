import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
	title: "Aquaculture Dashboard",
	description: "Pond-to-profit management for tilapia & multi-species farming",
};

export default function RootLayout({ children }: { children: ReactNode }) {
	return (
		<html lang="en">
			<body>{children}</body>
		</html>
	);
}