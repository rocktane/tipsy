import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Loader2, Save, Plus, X } from "lucide-react";
import { createTip } from "../../lib/baserow/tips";
import { getExistingCategories } from "../../lib/baserow/categories";
import { checkAuth } from "../../lib/auth/session";

export const Route = createFileRoute("/admin/tips/new")({
	loader: async () => {
		// Check auth on server
		const auth = await checkAuth();
		if (!auth.isLoggedIn) {
			throw redirect({ to: "/admin/login" });
		}
		const existingCategories = await getExistingCategories();
		return { existingCategories };
	},
	component: NewTipPage,
});

function NewTipPage() {
	const { existingCategories } = Route.useLoaderData();
	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);
	const [error, setError] = useState("");
	const [newCategory, setNewCategory] = useState("");

	const [formData, setFormData] = useState({
		title: "",
		excerpt: "",
		content: "",
		slug: "",
		url: "",
		coverImage: "",
		category: [] as string[],
		tags: "",
	});

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");

		try {
			await createTip({
				data: {
					title: formData.title,
					excerpt: formData.excerpt,
					content: formData.content,
					slug:
						formData.slug ||
						formData.title.toLowerCase().replace(/\s+/g, "-"),
					url: formData.url,
					coverImage: formData.coverImage,
					category: formData.category,
					tags: formData.tags
						.split(",")
						.map((t) => t.trim())
						.filter(Boolean),
					publishedAt: new Date().toISOString().split("T")[0],
					likes: 0,
				},
			});
			navigate({ to: "/admin" });
		} catch {
			setError("Failed to create tip");
		} finally {
			setIsLoading(false);
		}
	};

	const handleCategoryToggle = (categoryName: string) => {
		setFormData((prev) => ({
			...prev,
			category: prev.category.includes(categoryName)
				? prev.category.filter((c) => c !== categoryName)
				: [...prev.category, categoryName],
		}));
	};

	const handleAddNewCategory = () => {
		const trimmed = newCategory.trim();
		if (trimmed && !formData.category.includes(trimmed)) {
			setFormData((prev) => ({
				...prev,
				category: [...prev.category, trimmed],
			}));
			setNewCategory("");
		}
	};

	const handleRemoveCategory = (categoryName: string) => {
		setFormData((prev) => ({
			...prev,
			category: prev.category.filter((c) => c !== categoryName),
		}));
	};

	return (
		<div className="min-h-screen bg-[#050510]">
			<header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/80 border-b border-white/10 backdrop-blur-xl z-50">
				<div className="container mx-auto px-6 h-full flex items-center gap-4">
					<button
						type="button"
						onClick={() => navigate({ to: "/admin" })}
						className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
					>
						<ArrowLeft className="w-5 h-5" />
					</button>
					<span className="text-xl font-bold text-white">New Tip</span>
				</div>
			</header>

			<main className="container mx-auto px-6 pt-24 pb-12 max-w-3xl">
				<form onSubmit={handleSubmit} className="space-y-6">
					{error && (
						<div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400">
							{error}
						</div>
					)}

					<div className="bg-slate-900/50 border border-white/10 rounded-xl p-6 space-y-6">
						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Title *
							</label>
							<input
								type="text"
								value={formData.title}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, title: e.target.value }))
								}
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Slug
							</label>
							<input
								type="text"
								value={formData.slug}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, slug: e.target.value }))
								}
								placeholder="auto-generated-from-title"
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Excerpt *
							</label>
							<textarea
								value={formData.excerpt}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, excerpt: e.target.value }))
								}
								rows={2}
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
								required
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Content
							</label>
							<textarea
								value={formData.content}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, content: e.target.value }))
								}
								rows={8}
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								URL (external link)
							</label>
							<input
								type="url"
								value={formData.url}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, url: e.target.value }))
								}
								placeholder="https://"
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Cover Image URL
							</label>
							<input
								type="url"
								value={formData.coverImage}
								onChange={(e) =>
									setFormData((prev) => ({
										...prev,
										coverImage: e.target.value,
									}))
								}
								placeholder="https://"
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
							/>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Categories
							</label>

							{/* Selected categories */}
							{formData.category.length > 0 && (
								<div className="flex flex-wrap gap-2 mb-3">
									{formData.category.map((cat) => (
										<span
											key={cat}
											className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm bg-cyan-500 text-white"
										>
											{cat}
											<button
												type="button"
												onClick={() => handleRemoveCategory(cat)}
												className="hover:bg-white/20 rounded p-0.5"
											>
												<X className="w-3 h-3" />
											</button>
										</span>
									))}
								</div>
							)}

							{/* Existing categories */}
							{existingCategories.length > 0 && (
								<div className="mb-3">
									<p className="text-xs text-gray-500 mb-2">Existing categories:</p>
									<div className="flex flex-wrap gap-2">
										{existingCategories
											.filter((cat) => !formData.category.includes(cat.name))
											.map((cat) => (
												<button
													key={cat.id}
													type="button"
													onClick={() => handleCategoryToggle(cat.name)}
													className="px-3 py-1.5 rounded-lg text-sm bg-slate-800 text-gray-400 hover:bg-slate-700 transition-colors"
												>
													{cat.name}
												</button>
											))}
									</div>
								</div>
							)}

							{/* Add new category */}
							<div className="flex gap-2">
								<input
									type="text"
									value={newCategory}
									onChange={(e) => setNewCategory(e.target.value)}
									placeholder="Add new category..."
									className="flex-1 px-4 py-2 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
									onKeyDown={(e) => {
										if (e.key === "Enter") {
											e.preventDefault();
											handleAddNewCategory();
										}
									}}
								/>
								<button
									type="button"
									onClick={handleAddNewCategory}
									className="px-4 py-2 bg-slate-800 text-gray-400 hover:bg-slate-700 hover:text-white rounded-lg transition-colors"
								>
									<Plus className="w-4 h-4" />
								</button>
							</div>
						</div>

						<div>
							<label className="block text-sm font-medium text-gray-300 mb-2">
								Tags (comma-separated)
							</label>
							<input
								type="text"
								value={formData.tags}
								onChange={(e) =>
									setFormData((prev) => ({ ...prev, tags: e.target.value }))
								}
								placeholder="react, web, javascript"
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
							/>
						</div>
					</div>

					<div className="flex justify-end gap-4">
						<button
							type="button"
							onClick={() => navigate({ to: "/admin" })}
							className="px-6 py-3 text-gray-400 hover:text-white transition-colors"
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={isLoading}
							className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors disabled:opacity-50"
						>
							{isLoading ? (
								<Loader2 className="w-4 h-4 animate-spin" />
							) : (
								<Save className="w-4 h-4" />
							)}
							Create Tip
						</button>
					</div>
				</form>
			</main>
		</div>
	);
}
