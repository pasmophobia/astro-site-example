import eslintPluginAstro from "eslint-plugin-astro";
import tseslint from "typescript-eslint";

export default tseslint.config(
	...tseslint.configs.recommended,
	...eslintPluginAstro.configs.recommended,
	{
		files: ["**/*.astro", "**/*.svelte", "**/*.vue"],
		rules: {
			"prefer-const": "off",
		},
	},
	{
		ignores: ["dist/", ".astro/"],
	},
);
