import { Link } from '@tanstack/react-router'
import { Sparkles, Menu, X, Home, SquareFunction, Network } from 'lucide-react'
import { useState } from 'react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between border-b border-white/5 bg-[#050510]/80 backdrop-blur-xl text-white z-50 h-16 transition-all duration-300">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsOpen(true)}
            className="p-2 -ml-2 hover:bg-white/10 rounded-lg transition-colors text-gray-300 hover:text-white"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-500 shadow-lg shadow-cyan-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              Tipsy
            </span>
          </Link>
        </div>
      </header>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 animate-in fade-in duration-200"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-80 bg-[#0a0a16] border-r border-white/10 text-white shadow-2xl z-[60] transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 h-16 border-b border-white/5">
          <div className="flex items-center gap-3">
             <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-purple-500">
                <Sparkles className="w-4 h-4 text-white" />
             </div>
             <span className="text-xl font-bold text-white">
                Tipsy
             </span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto space-y-1">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">Navigation</p>

          <Link
            to="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
            activeProps={{ className: 'flex items-center gap-3 p-3 rounded-lg bg-cyan-500/10 text-cyan-400 transition-colors' }}
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">Home</span>
          </Link>

          <div className="pt-4 pb-2">
             <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-500">External Links</p>
          </div>

           <a
            href="https://tanstack.com/start"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
          >
            <SquareFunction className="w-5 h-5" />
            <span className="font-medium">TanStack Docs</span>
          </a>

           <a
            href="https://github.com/TanStack/start"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/5 text-gray-300 hover:text-white transition-colors"
          >
            <Network className="w-5 h-5" />
            <span className="font-medium">GitHub</span>
          </a>

        </nav>
      </aside>
    </>
  )
}
