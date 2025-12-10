import { createFileRoute, Link, useNavigate, redirect } from "@tanstack/react-router";
import { LayoutDashboard, FileText, LogOut, Plus } from "lucide-react";
import { getTips } from "../../lib/baserow/tips";
import { checkAuth, logout } from "../../lib/auth/session";

export const Route = createFileRoute("/admin/")({
	loader: async () => {
		// Check auth on server
		const auth = await checkAuth();
		if (!auth.isLoggedIn) {
			throw redirect({ to: "/admin/login" });
		}
		const tips = await getTips();
		return { tips };
	},
	component: AdminDashboard,
});

function AdminDashboard() {
	const { tips } = Route.useLoaderData();
	const navigate = useNavigate();

	const handleLogout = async () => {
		await logout();
		navigate({ to: "/admin/login" });
	};

	return (
		<div className="min-h-screen bg-[#050510]">
			{/* Admin Header */}
			<header className="fixed top-0 left-0 right-0 h-16 bg-slate-900/80 border-b border-white/10 backdrop-blur-xl z-50">
				<div className="container mx-auto px-6 h-full flex items-center justify-between">
					<div className="flex items-center gap-4">
						<LayoutDashboard className="w-6 h-6 text-cyan-400" />
						<span className="text-xl font-bold text-white">Tipsy Admin</span>
					</div>
					<button
						type="button"
						onClick={handleLogout}
						className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
					>
						<LogOut className="w-4 h-4" />
						Logout
					</button>
				</div>
			</header>

			<main className="container mx-auto px-6 pt-24 pb-12">
				{/* Stats */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
					<div className="bg-slate-900/50 border border-white/10 rounded-xl p-6">
						<div className="flex items-center gap-4">
							<div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center">
								<FileText className="w-6 h-6 text-cyan-400" />
							</div>
							<div>
								<p className="text-gray-400 text-sm">Total Tips</p>
								<p className="text-2xl font-bold text-white">{tips.length}</p>
							</div>
						</div>
					</div>
				</div>

				{/* Tips List */}
				<div className="bg-slate-900/50 border border-white/10 rounded-xl overflow-hidden">
					<div className="p-6 border-b border-white/10 flex items-center justify-between">
						<h2 className="text-xl font-bold text-white">Tips</h2>
						<Link
							to="/admin/tips/new"
							className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
						>
							<Plus className="w-4 h-4" />
							Add Tip
						</Link>
					</div>

					<div className="divide-y divide-white/5">
						{tips.map((tip) => (
							<Link
								key={tip.id}
								to="/admin/tips/$id"
								params={{ id: tip.id }}
								className="block p-6 hover:bg-white/5 transition-colors"
							>
								<div className="flex items-center justify-between">
									<div>
										<h3 className="text-white font-medium mb-1">{tip.title}</h3>
										<p className="text-gray-400 text-sm line-clamp-1">
											{tip.excerpt}
										</p>
									</div>
									<div className="text-gray-500 text-sm">
										{new Date(tip.publishedAt).toLocaleDateString()}
									</div>
								</div>
							</Link>
						))}

						{tips.length === 0 && (
							<div className="p-12 text-center text-gray-500">
								No tips yet. Create your first tip!
							</div>
						)}
					</div>
				</div>
			</main>
		</div>
	);
}
