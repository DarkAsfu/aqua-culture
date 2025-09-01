import { ReactNode, HTMLAttributes } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <div className={`rounded-lg border bg-card p-4 shadow-sm ${className}`}>{children}</div>;
}

export function CardHeader({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <div className={`mb-2 flex items-center justify-between ${className}`}>{children}</div>;
}

export function CardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
	return <h3 className={`text-sm font-medium text-foreground ${className}`}>{children}</h3>;
}

export function CardContent({ children, className = "", ...props }: { children: ReactNode; className?: string } & HTMLAttributes<HTMLDivElement>) {
	return (
		<div className={className} {...props}>
			{children}
		</div>
	);
}