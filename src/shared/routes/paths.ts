import type { PathNode } from "./types.ts";

export const paths = {
	label: "Home",
	path: "/",
	children: [
		{
			label: "Divisions & Teams",
			path: "/dep-and-div",
			children: [
				{
					label: "Divisions",
					path: "/dep-and-div/dep",
					children: [
						{
							label: "Navigation",
							path: "/dep-and-div/dep/domestic",
						},
						{
							label: "Communications",
							path: "/dep-and-div/dep/public",
						},
						{
							label: "Mission Planning",
							path: "/dep-and-div/dep/planning",
						},
						{
							label: "Imaging & Data",
							path: "/dep-and-div/dep/editing",
						},
						{
							label: "Outreach",
							path: "/dep-and-div/dep/promotion",
						},
						{
							label: "Flight Software",
							path: "/dep-and-div/dep/network",
						},
						{
							label: "Logistics",
							path: "/dep-and-div/dep/accounting",
						},
					],
				},
				{
					label: "Special Teams",
					path: "/dep-and-div/div",
					children: [
						{
							label: "Launch Operations",
							path: "/dep-and-div/div/grandprix",
						},
						{
							label: "Habitat & Structures",
							path: "/dep-and-div/div/decoration",
						},
						{
							label: "Cadet Support",
							path: "/dep-and-div/div/cheer",
						},
						{
							label: "Mascot & Media",
							path: "/dep-and-div/div/mascot",
						},
						{
							label: "Research Lab",
							path: "/dep-and-div/div/mystery",
						},
						{
							label: "Public Tours",
							path: "/dep-and-div/div/fair",
						},
					],
				},
			],
		},
		{
			label: "Calendar",
			path: "/events",
		},
		{
			label: "FAQ",
			path: "/faq",
		},
		{
			label: "Join",
			path: "/join",
		},
		{
			label: "Contact",
			path: "/contact",
		},
	],
} as const satisfies PathNode;
