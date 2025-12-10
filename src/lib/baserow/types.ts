// Types pour les réponses Baserow API

export interface BaserowResponse<T> {
	count: number;
	next: string | null;
	previous: string | null;
	results: T[];
}

// Type pour les fichiers Baserow
export interface BaserowFile {
	url: string;
	name: string;
	size: number;
	mime_type: string;
	is_image: boolean;
	image_width?: number;
	image_height?: number;
	uploaded_at: string;
	thumbnails?: {
		tiny: { url: string; width: number; height: number };
		small: { url: string; width: number; height: number };
	};
}

// Type brut retourné par Baserow pour un tip
export interface BaserowTip {
	id: number;
	title: string;
	excerpt: string;
	URL: string;
	published_at: string;
	slug: string;
	content: string;
	category: { id: number; value: string; color: string }[];
	tags: { id: number; value: string; color: string }[];
	likes: number;
	cover_image: string;
	// New image field - can be file upload array or URL field
	image: BaserowFile[] | string | null;
}

// Type transformé pour l'application
export interface Tip {
	id: string;
	title: string;
	excerpt: string;
	url: string;
	publishedAt: string;
	slug: string;
	content: string;
	categorySlugs: string[];
	tags: string[];
	likes: number;
	coverImage?: string;
}

// Métadonnées des catégories (gardées côté code pour icons/colors)
export interface CategoryMeta {
	slug: string;
	name: string;
	description?: string;
	icon: string; // Nom de l'icône Lucide
	color: string; // Classe Tailwind
}
