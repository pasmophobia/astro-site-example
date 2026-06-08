import type { AllPaths } from "../../shared/routes/types.ts";

export type DivisionKey =
	| "domestic"
	| "public"
	| "planning"
	| "editing"
	| "promotion"
	| "network"
	| "accounting"
	| "decoration"
	| "fair"
	| "grandprix"
	| "cheer"
	| "mystery"
	| "mascot"
	| "other";
type DivisionInfo = {
	title: string;
	color: string;
	path: AllPaths;
};

export const divisions: Record<DivisionKey, DivisionInfo> = {
	domestic: {
		title: "Navigation",
		color: "border-domestic text-domestic",
		path: "/dep-and-div/dep/domestic",
	},
	public: {
		title: "Communications",
		color: "border-public text-public",
		path: "/dep-and-div/dep/public",
	},
	planning: {
		title: "Mission Planning",
		color: "border-planning text-planning",
		path: "/dep-and-div/dep/planning",
	},
	editing: {
		title: "Imaging & Data",
		color: "border-editing text-editing",
		path: "/dep-and-div/dep/editing",
	},
	promotion: {
		title: "Outreach",
		color: "border-promotion text-promotion",
		path: "/dep-and-div/dep/promotion",
	},
	network: {
		title: "Flight Software",
		color: "border-network text-network",
		path: "/dep-and-div/dep/network",
	},
	accounting: {
		title: "Logistics",
		color: "border-accounting text-accounting",
		path: "/dep-and-div/dep/accounting",
	},
	decoration: {
		title: "Habitat & Structures",
		color: "border-decoration text-decoration",
		path: "/dep-and-div/div/decoration",
	},
	fair: {
		title: "Public Tours",
		color: "border-fair text-fair",
		path: "/dep-and-div/div/fair",
	},
	grandprix: {
		title: "Launch Operations",
		color: "border-grandprix text-grandprix",
		path: "/dep-and-div/div/grandprix",
	},
	cheer: {
		title: "Cadet Support",
		color: "border-cheer text-cheer",
		path: "/dep-and-div/div/cheer",
	},
	mystery: {
		title: "Research Lab",
		color: "border-mystery text-mystery",
		path: "/dep-and-div/div/mystery",
	},
	mascot: {
		title: "Mascot & Media",
		color: "border-mascot text-mascot",
		path: "/dep-and-div/div/mascot",
	},
	other: {
		title: "Other",
		color: "",
		path: "/",
	},
};
