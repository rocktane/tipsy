// Categories are now fully dynamic from Baserow
// No more hardcoded mapping - category names come directly from tips

import { createServerFn } from "@tanstack/react-start";
import { getTips } from "./tips";

export interface Category {
	id: string;
	slug: string;
	name: string;
}

// Extract unique categories from tips
export function extractCategoriesFromTips(
	tips: { categorySlugs: string[] }[],
): Category[] {
	const categorySet = new Set<string>();

	for (const tip of tips) {
		for (const slug of tip.categorySlugs) {
			categorySet.add(slug);
		}
	}

	return Array.from(categorySet)
		.sort()
		.map((name, index) => ({
			id: String(index + 1),
			slug: name,
			name: name, // Use the Baserow value directly as the display name
		}));
}

// Server function to get all existing categories
export const getExistingCategories = createServerFn({ method: "GET" }).handler(
	async () => {
		const tips = await getTips();
		return extractCategoriesFromTips(tips);
	},
);
