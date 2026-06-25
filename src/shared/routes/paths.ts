import type { PathNode } from "./types.ts";

export const paths = {
	label: "Home",
	path: "/",
	children: [
		{
			label: "Platform",
			path: "/platform",
			children: [
				{
					label: "Features",
					path: "/platform/features",
					children: [
						{
							label: "Dashboards",
							path: "/platform/features/dashboards",
						},
						{
							label: "Funnels",
							path: "/platform/features/funnels",
						},
						{
							label: "Retention",
							path: "/platform/features/retention",
						},
						{
							label: "Segments",
							path: "/platform/features/segments",
						},
						{
							label: "Alerts",
							path: "/platform/features/alerts",
						},
						{
							label: "Experiments",
							path: "/platform/features/experiments",
						},
						{
							label: "Data Governance",
							path: "/platform/features/governance",
						},
					],
				},
				{
					label: "Integrations",
					path: "/platform/integrations",
					children: [
						{
							label: "Slack",
							path: "/platform/integrations/slack",
						},
						{
							label: "GitHub",
							path: "/platform/integrations/github",
						},
						{
							label: "Snowflake",
							path: "/platform/integrations/snowflake",
						},
						{
							label: "Salesforce",
							path: "/platform/integrations/salesforce",
						},
						{
							label: "Webhooks",
							path: "/platform/integrations/webhooks",
						},
						{
							label: "BigQuery",
							path: "/platform/integrations/bigquery",
						},
					],
				},
			],
		},
		{
			label: "Roadmap",
			path: "/roadmap",
		},
		{
			label: "FAQ",
			path: "/faq",
		},
		{
			label: "Pricing",
			path: "/pricing",
		},
		{
			label: "Careers",
			path: "/careers",
		},
		{
			label: "Contact",
			path: "/contact",
		},
	],
} as const satisfies PathNode;
