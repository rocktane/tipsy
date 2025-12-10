import { createServerFn } from "@tanstack/react-start";
import {
	baserowCreate,
	baserowDelete,
	baserowFetch,
	baserowFetchRow,
	baserowUpdate,
} from "./client";
import type { BaserowResponse, BaserowTip, Tip } from "./types";

const TIPS_TABLE_ID = process.env.TIPS_TABLE_ID || "767852";

// Extract image URL from Baserow image field
function extractImageUrl(
	imageField: BaserowTip["image"],
	coverImage?: string,
): string | undefined {
	// Priority: new image field > cover_image field
	if (imageField) {
		// If it's a file array (uploaded file)
		if (Array.isArray(imageField) && imageField.length > 0) {
			return imageField[0].url;
		}
		// If it's a string (URL field)
		if (typeof imageField === "string" && imageField.trim()) {
			return imageField;
		}
	}
	// Fallback to cover_image
	if (coverImage && coverImage.trim()) {
		return coverImage;
	}
	return undefined;
}

// Transformer un tip Baserow en tip application
function transformTip(raw: BaserowTip): Tip {
	return {
		id: String(raw.id),
		title: raw.title,
		excerpt: raw.excerpt,
		url: raw.URL,
		publishedAt: raw.published_at,
		slug: raw.slug,
		content: raw.content,
		categorySlugs: raw.category?.map((c) => c.value) || [],
		tags: raw.tags?.map((t) => t.value) || [],
		likes: raw.likes || 0,
		coverImage: extractImageUrl(raw.image, raw.cover_image),
	};
}

// Récupérer tous les tips
export const getTips = createServerFn({ method: "GET" }).handler(async () => {
	const data = await baserowFetch<BaserowResponse<BaserowTip>>(TIPS_TABLE_ID, {
		params: {
			order_by: "-published_at",
		},
	});
	return data.results.map(transformTip);
});

// Récupérer un tip par son slug
export const getTipBySlug = createServerFn({ method: "GET" }).handler(
	async (ctx) => {
		const slug = ctx.data as string;
		const data = await baserowFetch<BaserowResponse<BaserowTip>>(
			TIPS_TABLE_ID,
			{
				params: {
					filter__slug__equal: slug,
				},
			},
		);
		const tip = data.results[0];
		return tip ? transformTip(tip) : null;
	},
);

// Récupérer un tip par son ID
export const getTipById = createServerFn({ method: "GET" }).handler(
	async (ctx) => {
		const id = ctx.data as string;
		const tip = await baserowFetchRow<BaserowTip>(TIPS_TABLE_ID, Number(id));
		return transformTip(tip);
	},
);

// Types pour la création/mise à jour
interface CreateTipData {
	title: string;
	excerpt: string;
	url: string;
	publishedAt: string;
	slug: string;
	content: string;
	category: string[];
	tags: string[];
	likes: number;
	coverImage?: string;
}

interface UpdateTipData {
	id: string;
	updates: Partial<CreateTipData>;
}

// Créer un nouveau tip
export const createTip = createServerFn({ method: "POST" }).handler(
	async (ctx) => {
		const data = ctx.data as CreateTipData;
		const baserowData = {
			title: data.title,
			excerpt: data.excerpt,
			URL: data.url,
			published_at: data.publishedAt,
			slug: data.slug,
			content: data.content,
			category: data.category,
			tags: data.tags,
			likes: data.likes,
			cover_image: data.coverImage || "",
		};
		const created = await baserowCreate<BaserowTip>(TIPS_TABLE_ID, baserowData);
		return transformTip(created);
	},
);

// Mettre à jour un tip
export const updateTip = createServerFn({ method: "POST" }).handler(
	async (ctx) => {
		const data = ctx.data as UpdateTipData;
		const baserowData: Record<string, unknown> = {};

		if (data.updates.title !== undefined)
			baserowData.title = data.updates.title;
		if (data.updates.excerpt !== undefined)
			baserowData.excerpt = data.updates.excerpt;
		if (data.updates.url !== undefined) baserowData.URL = data.updates.url;
		if (data.updates.publishedAt !== undefined)
			baserowData.published_at = data.updates.publishedAt;
		if (data.updates.slug !== undefined) baserowData.slug = data.updates.slug;
		if (data.updates.content !== undefined)
			baserowData.content = data.updates.content;
		if (data.updates.category !== undefined)
			baserowData.category = data.updates.category;
		if (data.updates.tags !== undefined) baserowData.tags = data.updates.tags;
		if (data.updates.likes !== undefined)
			baserowData.likes = data.updates.likes;
		if (data.updates.coverImage !== undefined)
			baserowData.cover_image = data.updates.coverImage;

		const updated = await baserowUpdate<BaserowTip>(
			TIPS_TABLE_ID,
			Number(data.id),
			baserowData,
		);
		return transformTip(updated);
	},
);

// Supprimer un tip
export const deleteTip = createServerFn({ method: "POST" }).handler(
	async (ctx) => {
		const id = ctx.data as string;
		await baserowDelete(TIPS_TABLE_ID, Number(id));
		return { success: true };
	},
);

// Incrémenter les likes d'un tip
export const incrementLikes = createServerFn({ method: "POST" }).handler(
	async (ctx) => {
		const id = ctx.data as string;
		// D'abord récupérer le tip pour avoir le nombre actuel de likes
		const tip = await baserowFetchRow<BaserowTip>(TIPS_TABLE_ID, Number(id));
		const newLikes = (tip.likes || 0) + 1;

		const updated = await baserowUpdate<BaserowTip>(TIPS_TABLE_ID, Number(id), {
			likes: newLikes,
		});
		return transformTip(updated);
	},
);
