import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { login, checkAuth } from "../../lib/auth/session";

export const Route = createFileRoute("/admin/login")({
	loader: async () => {
		// Check if already logged in
		const auth = await checkAuth();
		return { isLoggedIn: auth.isLoggedIn };
	},
	component: LoginPage,
});

function LoginPage() {
	const { isLoggedIn } = Route.useLoaderData();
	const navigate = useNavigate();
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	// Redirect if already logged in
	if (isLoggedIn) {
		navigate({ to: "/admin" });
		return null;
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			const result = await login({ data: { password } });
			if (result.success) {
				navigate({ to: "/admin" });
			} else {
				setError(result.error || "Login failed");
			}
		} catch {
			setError("An error occurred");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-[#050510] flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				<div className="bg-slate-900/50 border border-white/10 rounded-2xl p-8 backdrop-blur-xl">
					<div className="flex items-center justify-center mb-8">
						<div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-purple-500 flex items-center justify-center">
							<Lock className="w-8 h-8 text-white" />
						</div>
					</div>

					<h1 className="text-2xl font-bold text-white text-center mb-2">
						Admin Login
					</h1>
					<p className="text-gray-400 text-center mb-8">
						Enter the admin password to continue
					</p>

					<form onSubmit={handleSubmit} className="space-y-6">
						{error && (
							<div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-400 text-sm">
								<AlertCircle className="w-4 h-4 flex-shrink-0" />
								{error}
							</div>
						)}

						<div>
							<label
								htmlFor="password"
								className="block text-sm font-medium text-gray-300 mb-2"
							>
								Password
							</label>
							<input
								type="password"
								id="password"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								className="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-transparent transition-all"
								placeholder="Enter admin password"
								required
							/>
						</div>

						<button
							type="submit"
							disabled={isLoading}
							className="w-full py-3 px-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-medium rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
						>
							{isLoading ? (
								<>
									<Loader2 className="w-4 h-4 animate-spin" />
									Logging in...
								</>
							) : (
								"Login"
							)}
						</button>
					</form>
				</div>
			</div>
		</div>
	);
}
