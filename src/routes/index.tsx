import { createFileRoute } from "@tanstack/react-router";
import {
	X,
	Heart,
	Clock,
	Loader2,
	ExternalLink,
	Search,
} from "lucide-react";
import * as React from "react";
import { flushSync } from "react-dom";
import { cn } from "../lib/utils";
import { getTips } from "../lib/baserow/tips";
import { extractCategoriesFromTips } from "../lib/baserow/categories";
import type { Tip } from "../lib/baserow/types";

// --- Route Definition ---
export const Route = createFileRoute("/")({
	loader: async () => {
		const tips = await getTips();
		const categories = extractCategoriesFromTips(tips);
		return { tips, categories };
	},
	component: TipsyDashboard,
});

// --- UI Components ---

function Badge({
	children,
	className,
	variant = "default",
	...props
}: {
	children: React.ReactNode;
	className?: string;
	variant?: "default" | "accent" | "outline";
} & React.HTMLAttributes<HTMLSpanElement>) {
	const variants = {
		default: "bg-white/10 text-white backdrop-blur-md border border-white/5",
		accent: "bg-cyan-500/20 text-cyan-300 border border-cyan-500/20",
		outline: "border border-white/20 text-gray-400",
	};
	return (
		<span
			className={cn(
				"inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors",
				variants[variant],
				className,
			)}
			{...props}
		>
			{children}
		</span>
	);
}

function Card({
	className,
	children,
	onClick,
	...props
}: React.HTMLAttributes<HTMLDivElement>) {
	return (
		<div
			onClick={onClick}
			className={cn(
				"group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/40 p-1 backdrop-blur-xl transition-all hover:bg-slate-900/60 hover:border-white/10 hover:shadow-2xl hover:shadow-cyan-900/20 cursor-pointer",
				className,
			)}
			{...props}
		>
			<div className="absolute inset-0 bg-linear-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
			<div className="relative h-full w-full rounded-xl bg-slate-950/50 p-5">
				{children}
			</div>
		</div>
	);
}

// --- Placeholder Patterns (8 variants) ---
const PLACEHOLDER_PATTERNS = [
	// 1. Gradient waves
	(seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20">
			<svg className="h-full w-full opacity-30" viewBox="0 0 100 100" preserveAspectRatio="none">
				<path d={`M0,${50 + Math.sin(seed) * 20} Q25,${30 + Math.cos(seed) * 15} 50,${50 + Math.sin(seed * 2) * 20} T100,${50 + Math.cos(seed) * 20} V100 H0 Z`} fill="currentColor" className="text-cyan-400" />
			</svg>
		</div>
	),
	// 2. Circles pattern
	(seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-blue-600/20 to-indigo-600/20 flex items-center justify-center overflow-hidden">
			<div className="absolute" style={{ top: `${20 + (seed % 3) * 10}%`, left: `${10 + (seed % 4) * 15}%` }}>
				<div className="w-24 h-24 rounded-full bg-blue-400/20 blur-xl" />
			</div>
			<div className="absolute" style={{ bottom: `${10 + (seed % 2) * 15}%`, right: `${20 + (seed % 3) * 10}%` }}>
				<div className="w-32 h-32 rounded-full bg-purple-400/20 blur-xl" />
			</div>
		</div>
	),
	// 3. Grid pattern
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-emerald-600/20 to-teal-600/20">
			<div className="h-full w-full" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
		</div>
	),
	// 4. Diagonal stripes
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-orange-500/20 to-red-500/20">
			<div className="h-full w-full opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)' }} />
		</div>
	),
	// 5. Abstract shapes
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-violet-600/20 to-fuchsia-600/20 overflow-hidden">
			<div className="absolute -top-10 -right-10 w-40 h-40 bg-violet-400/20 rounded-full blur-2xl" />
			<div className="absolute -bottom-10 -left-10 w-32 h-32 bg-fuchsia-400/20 rounded-full blur-2xl" />
		</div>
	),
	// 6. Dots pattern
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-sky-600/20 to-cyan-600/20">
			<div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '16px 16px' }} />
		</div>
	),
	// 7. Mesh gradient
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-rose-500/20 via-amber-500/20 to-yellow-500/20">
			<div className="absolute inset-0 bg-linear-to-tl from-transparent via-white/5 to-transparent" />
		</div>
	),
	// 8. Geometric
	(_seed: number) => (
		<div className="h-full w-full bg-linear-to-br from-slate-600/30 to-zinc-700/30 overflow-hidden">
			<div className="absolute top-4 left-4 w-16 h-16 border border-white/10 rotate-45" />
			<div className="absolute bottom-4 right-4 w-12 h-12 border border-white/10 rotate-12" />
			<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border border-white/10 rounded-full" />
		</div>
	),
];

// Get a consistent placeholder for a tip based on its ID
function getPlaceholderPattern(tipId: string) {
	const seed = tipId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
	const patternIndex = seed % PLACEHOLDER_PATTERNS.length;
	return PLACEHOLDER_PATTERNS[patternIndex](seed);
}

// Component to handle image with fallback to placeholder
function TipImage({ tip, isSelected }: { tip: Tip; isSelected: boolean }) {
	const [showPlaceholder, setShowPlaceholder] = React.useState(false);
	const hasValidImage = tip.coverImage && tip.coverImage.trim();
	const viewTransitionName = isSelected ? "none" : `tip-image-${tip.id}`;

	return (
		<div className="mb-5 rounded-lg overflow-hidden h-40 w-full relative">
			<div className="absolute inset-0 bg-linear-to-t from-slate-900/50 to-transparent z-10" />
			{hasValidImage && !showPlaceholder ? (
				<img
					src={tip.coverImage}
					alt={tip.title}
					className="h-full w-full object-cover"
					style={{ viewTransitionName }}
					onError={() => setShowPlaceholder(true)}
				/>
			) : (
				<div
					className="h-full w-full"
					style={{ viewTransitionName }}
				>
					{getPlaceholderPattern(tip.id)}
				</div>
			)}
		</div>
	);
}

// Modal image component with fallback
function ModalImage({ tip }: { tip: Tip }) {
	const [showPlaceholder, setShowPlaceholder] = React.useState(false);
	const hasValidImage = tip.coverImage && tip.coverImage.trim();
	const viewTransitionName = `tip-image-${tip.id}`;

	return (
		<div className="h-full w-full">
			{hasValidImage && !showPlaceholder ? (
				<img
					src={tip.coverImage}
					alt={tip.title}
					className="h-full w-full object-cover"
					style={{ viewTransitionName }}
					onError={() => setShowPlaceholder(true)}
				/>
			) : (
				<div
					className="h-full w-full"
					style={{ viewTransitionName }}
				>
					{getPlaceholderPattern(tip.id)}
				</div>
			)}
		</div>
	);
}

// --- Detail Modal ---
function TipDetailModal({ tip, onClose }: { tip: Tip; onClose: () => void }) {
	const { title, content, publishedAt, categorySlugs, url } = tip;

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
			<div
				role="button"
				tabIndex={0}
				className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-default"
				style={{ viewTransitionName: "modal-backdrop" }}
				onClick={onClose}
				onKeyDown={(e) => e.key === "Escape" && onClose()}
			/>
			<div
				className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0a0a16] border border-white/10 shadow-2xl"
				style={{ viewTransitionName: "modal-container" }}
			>
				{/* Header Image or Placeholder */}
				<div className="relative h-64 w-full sm:h-80">
					<div className="absolute inset-0 bg-linear-to-t from-[#0a0a16] to-transparent z-10" />
					<ModalImage tip={tip} />
					<button
						type="button"
						onClick={onClose}
						className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
					>
						<X className="w-5 h-5" />
					</button>
				</div>

				{/* Content */}
				<div className="relative z-10 p-8 pt-0 -mt-10">
					<div className="flex gap-2 mb-4 flex-wrap">
						<div
							className="flex gap-2 flex-wrap"
							style={{ viewTransitionName: `tip-categories-${tip.id}` }}
						>
							{categorySlugs.length > 0 ? (
								categorySlugs.map((slug) => (
									<Badge key={slug} variant="accent">
										{slug}
									</Badge>
								))
							) : (
								<Badge variant="accent">Uncategorized</Badge>
							)}
						</div>
						<Badge
							variant="outline"
							style={{ viewTransitionName: `tip-date-${tip.id}` }}
						>
							{new Date(publishedAt).toLocaleDateString()}
						</Badge>
					</div>

					<h2
						className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight"
						style={{ viewTransitionName: `tip-title-${tip.id}` }}
					>
						{title}
					</h2>

					{url && (
						<a
							href={url}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 mb-8 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 hover:bg-cyan-500/20 transition-colors"
						>
							<ExternalLink className="w-4 h-4" />
							Voir la ressource
						</a>
					)}

					<div className="prose prose-invert prose-lg max-w-none text-gray-300 pt-6 border-t border-white/5">
						{content ? (
							content.split("\n").map((paragraph, i) => (
								<p key={`${i}-${paragraph.substring(0, 10)}`} className="mb-4">
									{paragraph}
								</p>
							))
						) : (
							<p>No content available for this tip.</p>
						)}
					</div>
				</div>
			</div>
		</div>
	);
}

// --- Main Page ---

function TipsyDashboard() {
	const { tips, categories } = Route.useLoaderData();
	const [activeCategory, setActiveCategory] = React.useState("all");
	const [searchQuery, setSearchQuery] = React.useState("");
	const [selectedTip, setSelectedTip] = React.useState<Tip | null>(null);

	const handleSelectTip = (tip: Tip | null) => {
		document.startViewTransition(() => {
			flushSync(() => {
				setSelectedTip(tip);
			});
		});
	};

	const filteredTips = React.useMemo(() => {
		let result = tips;

		// Filter by search query
		if (searchQuery.trim()) {
			const query = searchQuery.toLowerCase();
			result = result.filter(
				(tip) =>
					tip.title.toLowerCase().includes(query) ||
					tip.excerpt.toLowerCase().includes(query) ||
					tip.tags.some((tag) => tag.toLowerCase().includes(query)),
			);
		}

		// Filter by category
		if (activeCategory === "all") {
			// For "Discover", show only the 5 latest tips (unless searching)
			return searchQuery.trim() ? result : result.slice(0, 5);
		}

		return result.filter((tip) => tip.categorySlugs.includes(activeCategory));
	}, [tips, activeCategory, searchQuery]);

	// Get current category info
	const currentCategoryInfo = React.useMemo(() => {
		if (searchQuery.trim()) {
			return {
				name: "Recherche",
				description: `${filteredTips.length} résultat${filteredTips.length !== 1 ? "s" : ""} pour "${searchQuery}"`,
			};
		}
		if (activeCategory === "all") {
			return { name: "Discover", description: "Les 5 derniers tips" };
		}
		return { name: activeCategory, description: `Tips dans ${activeCategory}` };
	}, [activeCategory, searchQuery, filteredTips.length]);

	return (
		<div className="min-h-screen bg-[#050510] text-slate-200 selection:bg-cyan-500/30 font-sans">
			{/* Detail View Overlay */}
			{selectedTip && (
				<TipDetailModal
					tip={selectedTip}
					onClose={() => handleSelectTip(null)}
				/>
			)}

			<main className="container mx-auto px-4 md:px-6 py-8 pt-20">
				{/* Search and Category Chips */}
				<div className="flex items-center gap-3 pb-6 -mx-4 px-4 md:mx-0 md:px-0">
					{/* Search Bar */}
					<div className="relative shrink-0">
						<Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							placeholder="Search..."
							className="w-40 md:w-56 pl-9 pr-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent"
						/>
					</div>

					{/* Categories */}
					<div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
						<button
							type="button"
							onClick={() => setActiveCategory("all")}
							className={cn(
								"px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
								activeCategory === "all"
									? "bg-linear-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/20"
									: "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5",
							)}
						>
							Discover
						</button>
						{categories.map((cat) => (
							<button
								type="button"
								key={cat.id}
								onClick={() => setActiveCategory(cat.slug)}
								className={cn(
									"px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
									activeCategory === cat.slug
										? "bg-linear-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20"
										: "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5",
								)}
							>
								{cat.name}
							</button>
						))}
					</div>
				</div>

				{/* Section Header */}
				<div className="mb-8 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
					<h1 className="text-3xl font-bold text-white mb-2">
						{currentCategoryInfo.name}
					</h1>
					<p className="text-gray-400">{currentCategoryInfo.description}</p>
				</div>

				{/* Masonry Grid */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{filteredTips.map((tip) => (
						<Card key={tip.id} onClick={() => handleSelectTip(tip)}>
							<div className="flex flex-col h-full">
								{/* Image or Placeholder */}
								<TipImage tip={tip} isSelected={selectedTip?.id === tip.id} />


								{/* Categories */}
								<div className="flex items-center gap-2 mb-3 flex-wrap">
									<div
										className="flex gap-2 flex-wrap"
										style={{
											viewTransitionName:
												selectedTip?.id === tip.id
													? "none"
													: `tip-categories-${tip.id}`,
										}}
									>
										{tip.categorySlugs.length > 0 ? (
											tip.categorySlugs.map((cat) => (
												<Badge
													key={cat}
													variant="accent"
													className="text-[10px] uppercase tracking-wider"
												>
													{cat}
												</Badge>
											))
										) : (
											<Badge
												variant="accent"
												className="text-[10px] uppercase tracking-wider"
											>
												Uncategorized
											</Badge>
										)}
									</div>
									<span
										className="text-gray-500 text-xs flex items-center gap-1"
										style={{
											viewTransitionName:
												selectedTip?.id === tip.id
													? "none"
													: `tip-date-${tip.id}`,
										}}
									>
										<Clock className="w-3 h-3" />
										{new Date(tip.publishedAt).toLocaleDateString()}
									</span>
								</div>

								<h3
									className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-cyan-400 transition-colors"
									style={{
										viewTransitionName:
											selectedTip?.id === tip.id
												? "none"
												: `tip-title-${tip.id}`,
									}}
								>
									{tip.title}
								</h3>

								<p className="text-gray-400 text-sm line-clamp-2 mb-4">
									{tip.excerpt}
								</p>

								<div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
									<div className="flex gap-1 flex-wrap">
										{tip.tags.slice(0, 2).map((tag) => (
											<span key={tag} className="text-xs text-gray-500">
												#{tag}
											</span>
										))}
									</div>
									<div className="flex items-center gap-1 text-gray-500 text-xs">
										<Heart className="w-3 h-3" />
										{tip.likes}
									</div>
								</div>
							</div>
						</Card>
					))}
				</div>

				{filteredTips.length === 0 && (
					<div className="flex flex-col items-center justify-center py-20">
						<div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
							<Loader2 className="w-6 h-6 text-gray-500 animate-spin" />
						</div>
						<p className="text-gray-500">No tips found in this category.</p>
					</div>
				)}
			</main>
		</div>
	);
}
