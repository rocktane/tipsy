import { createFileRoute, useNavigate, redirect } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft, Loader2, Save, Trash2, Plus, X } from "lucide-react";
import { getTipById, updateTip, deleteTip } from "../../lib/baserow/tips";
import { getExistingCategories } from "../../lib/baserow/categories";
import { checkAuth } from "../../lib/auth/session";

export const Route = createFileRoute("/admin/tips/$id")({
	loader: async ({ params }) => {
		// Check auth on server
		const auth = await checkAuth();
		if (!auth.isLoggedIn) {
			throw redirect({ to: "/admin/login" });
		}
		const [tip, existingCategories] = await Promise.all([
			getTipById({ data: params.id }),
			getExistingCategories(),
		]);
		return { tip, existingCategories };
	},
	component: EditTipPage,
});

function EditTipPage() {
	const { tip, existingCategories } = Route.useLoaderData();
	const navigate = useNavigate();
	const [isLoading, setIsLoading] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [error, setError] = useState("");
	const [newCategory, setNewCategory] = useState("");

	const [formData, setFormData] = useState({
		title: tip?.title || "",
		excerpt: tip?.excerpt || "",
		content: tip?.content || "",
		slug: tip?.slug || "",
		url: tip?.url || "",
		coverImage: tip?.coverImage || "",
		category: tip?.categorySlugs || [],
		tags: tip?.tags?.join(", ") || "",
	});

	if (!tip) {
		return (
			<div className="min-h-screen bg-[#050510] flex items-center justify-center">
				<p className="text-gray-400">Tip not found</p>
			</div>
		);
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setIsLoading(true);
		setError("");

		try {
			await updateTip({
				data: {
					id: tip.id,
					updates: {
						title: formData.title,
						excerpt: formData.excerpt,
						content: formData.content,
						slug: formData.slug,
						url: formData.url,
						coverImage: formData.coverImage,
						category: formData.category,
						tags: formData.tags
							.split(",")
							.map((t) => t.trim())
							.filter(Boolean),
					},
				},
			});
			navigate({ to: "/admin" });
		} catch {
			setError("Failed to update tip");
		} finally {
			setIsLoading(false);
		}
	};

	const handleDelete = async () => {
		if (!confirm("Are you sure you want to delete this tip?")) return;

		setIsDeleting(true);
		try {
			await deleteTip({ data: tip.id });
			navigate({ to: "/admin" });
		} catch {
			setError("Failed to delete tip");
			setIsDeleting(false);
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

	// Combine existing categories with any categories from the current tip that might not be in the list
	const allKnownCategories = [
		...existingCategories,
		...formData.category
			.filter((cat) => !existingCategories.some((ec) => ec.name === cat))
			.map((cat, index) => ({ id: `new-${index}`, slug: cat, name: cat })),
	];

	return (
		<div className="min-h-screen bg-[#050510]">
			<header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/80 border-b border-white/10 backdrop-blur-xl z-50">
				<div className="container mx-auto px-6 h-full flex items-center justify-between">
					<div className="flex items-center gap-4">
						<button
							type="button"
							onClick={() => navigate({ to: "/admin" })}
							className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
						>
							<ArrowLeft className="w-5 h-5" />
						</button>
						<span className="text-xl font-bold text-white">Edit Tip</span>
					</div>
					<button
						type="button"
						onClick={handleDelete}
						disabled={isDeleting}
						className="flex items-center gap-2 px-4 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors disabled:opacity-50"
					>
						{isDeleting ? (
							<Loader2 className="w-4 h-4 animate-spin" />
						) : (
							<Trash2 className="w-4 h-4" />
						)}
						Delete
					</button>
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
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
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
							Save Changes
						</button>
					</div>
				</form>
			</main>
		</div>
	);
}
