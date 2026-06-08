import type { paths } from "./paths.ts";

export type PathNode = {
	label: string;
	path: string;
	children?: readonly PathNode[];
};

/**
 * Conditional type that recursively extracts the `path` property of every node
 * in a `PathNode` tree structure as a union type.
 *
 * @typeParam T - The node to traverse. Expected to have the shape
 *   `{ label: string; path: string; children?: readonly PathNode[] }`.
 *
 * ## Example
 * ```ts
 * // assuming the paths definition is typed with as const satisfies readonly PathNode[]
 * type AllPaths = ExtractPaths<(typeof paths)[number]>;
 * // => "/" | "/dep-and-div" | "/dep-and-div/dep" | "/dep-and-div/dep/domestic" | ...
 * ```
 */
export type ExtractPaths<T> = T extends {
	label: string;
	path: infer P;
	children?: infer C;
}
	? P | (C extends readonly PathNode[] ? ExtractPaths<C[number]> : never)
	: never;

/**
 * Union type of every `path` property extracted from the `paths` tree.
 */
export type AllPaths = ExtractPaths<typeof paths>;

export type Department =
	| "Editing"
	| "Planning"
	| "Promotion"
	| "Network"
	| "Public"
	| "Domestic"
	| "Accounting"
	| "Fair"
	| "Grandprix"
	| "Cheer"
	| "Mascot"
	| "Mystery"
	| "Decoration"
	| "Other";
