import { paths } from "./paths.ts";
import type { AllPaths, PathNode } from "./types.ts";

/**
 * Recursively searches for the path (ancestor chain) from the root node to the
 * node matching the given path.
 *
 * Traverses the tree depth-first; when a node whose `path` matches is found,
 * returns the array of `PathNode`s from the root down to that node.
 * Returns `undefined` if no match is found.
 *
 * @param parent - The node to start the search from
 * @param path - The path string to search for
 * @returns `PathNode[]` from the root to the matching node, or `undefined` if not found
 */
function getChain_(parent: PathNode, path: string): PathNode[] | undefined {
	if (parent.path === path) return [parent];

	for (const child of parent.children ?? []) {
		const chain = getChain_(child, path);
		if (chain) return [parent, ...chain];
	}
}

/**
 * Returns the breadcrumb list (the path from the root to the matching node) for
 * the given path.
 *
 * Searches the entire `paths` tree and builds the ancestor chain down to the
 * node matching `path`.
 *
 * @param path - The target path. The `AllPaths` type only accepts paths defined in `paths`.
 * @returns The array of `PathNode`s from the root to the matching node.
 *
 * @example
 * ```ts
 * getChain("/dep-and-div/dep/domestic");
 * // => [
 * //   { label: "Divisions & Teams", path: "/dep-and-div", children: [...] },
 * //   { label: "Divisions", path: "/dep-and-div/dep", children: [...] },
 * //   { label: "Navigation", path: "/dep-and-div/dep/domestic" }
 * // ]
 * ```
 */
export function getChain(path: AllPaths): PathNode[] {
	return getChain_(paths, path) as PathNode[];
}
