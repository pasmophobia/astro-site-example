import type { AllPaths } from "../../shared/routes/types.ts";

export type CatalogKey =
	| "dashboards"
	| "funnels"
	| "retention"
	| "segments"
	| "alerts"
	| "experiments"
	| "governance"
	| "slack"
	| "github"
	| "snowflake"
	| "salesforce"
	| "webhooks"
	| "bigquery"
	| "other";

type CatalogEntry = {
	title: string;
	color: string;
	path: AllPaths;
};

export const catalog: Record<CatalogKey, CatalogEntry> = {
	dashboards: {
		title: "Dashboards",
		color: "border-dashboards text-dashboards",
		path: "/platform/features/dashboards",
	},
	funnels: {
		title: "Funnels",
		color: "border-funnels text-funnels",
		path: "/platform/features/funnels",
	},
	retention: {
		title: "Retention",
		color: "border-retention text-retention",
		path: "/platform/features/retention",
	},
	segments: {
		title: "Segments",
		color: "border-segments text-segments",
		path: "/platform/features/segments",
	},
	alerts: {
		title: "Alerts",
		color: "border-alerts text-alerts",
		path: "/platform/features/alerts",
	},
	experiments: {
		title: "Experiments",
		color: "border-experiments text-experiments",
		path: "/platform/features/experiments",
	},
	governance: {
		title: "Data Governance",
		color: "border-governance text-governance",
		path: "/platform/features/governance",
	},
	slack: {
		title: "Slack",
		color: "border-slack text-slack",
		path: "/platform/integrations/slack",
	},
	github: {
		title: "GitHub",
		color: "border-github text-github",
		path: "/platform/integrations/github",
	},
	snowflake: {
		title: "Snowflake",
		color: "border-snowflake text-snowflake",
		path: "/platform/integrations/snowflake",
	},
	salesforce: {
		title: "Salesforce",
		color: "border-salesforce text-salesforce",
		path: "/platform/integrations/salesforce",
	},
	webhooks: {
		title: "Webhooks",
		color: "border-webhooks text-webhooks",
		path: "/platform/integrations/webhooks",
	},
	bigquery: {
		title: "BigQuery",
		color: "border-bigquery text-bigquery",
		path: "/platform/integrations/bigquery",
	},
	other: {
		title: "Other",
		color: "",
		path: "/",
	},
};
