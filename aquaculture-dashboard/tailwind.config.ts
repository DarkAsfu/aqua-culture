import type { Config } from "tailwindcss";

const config: Config = {
	content: [
		"./src/pages/**/*.{js,ts,jsx,tsx}",
		"./src/components/**/*.{js,ts,jsx,tsx}",
		"./src/app/**/*.{js,ts,jsx,tsx}",
	],
	theme: {
		extend: {
			colors: {
				background: "hsl(0 0% 100%)",
				foreground: "hsl(222.2 47.4% 11.2%)",
				muted: "hsl(210 40% 96.1%)",
				card: {
					DEFAULT: "#ffffff",
					foreground: "hsl(222.2 47.4% 11.2%)",
				},
				primary: {
					DEFAULT: "hsl(221.2 83.2% 53.3%)",
					foreground: "#ffffff",
				},
				secondary: {
					DEFAULT: "hsl(210 40% 96.1%)",
					foreground: "hsl(222.2 47.4% 11.2%)",
				},
				warning: {
					DEFAULT: "#fbbf24",
					foreground: "#111827",
				},
				danger: {
					DEFAULT: "#ef4444",
					foreground: "#ffffff",
				},
				success: {
					DEFAULT: "#10b981",
					foreground: "#ffffff",
				},
			},
			borderRadius: {
				lg: "0.5rem",
				md: "0.375rem",
				sm: "0.25rem",
			},
		},
	},
	plugins: [],
};

export default config;