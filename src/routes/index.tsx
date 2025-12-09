import { createFileRoute } from '@tanstack/react-router'
import {
  X,
  Flame,
  Heart,
  Sparkles,
  Clock,
  Loader2,
  Calendar,
} from 'lucide-react'
import * as React from 'react'
import { cn } from '../lib/utils'
import { TIPS, CATEGORIES, type Tip, type Category } from '../data/content'

// --- Route Definition ---
// No loader needed as data is static/local now
export const Route = createFileRoute('/')({
  component: TipsyDashboard,
})

// --- UI Components ---

function Badge({ children, className, variant = 'default' }: { children: React.ReactNode, className?: string, variant?: 'default' | 'accent' | 'outline' }) {
  const variants = {
    default: 'bg-white/10 text-white backdrop-blur-md border border-white/5',
    accent: 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/20',
    outline: 'border border-white/20 text-gray-400',
  }
  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold transition-colors', variants[variant], className)}>
      {children}
    </span>
  )
}

function Card({ className, children, onClick, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'group relative overflow-hidden rounded-2xl border border-white/5 bg-slate-900/40 p-1 backdrop-blur-xl transition-all hover:bg-slate-900/60 hover:border-white/10 hover:shadow-2xl hover:shadow-cyan-900/20 cursor-pointer',
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
      <div className="relative h-full w-full rounded-xl bg-slate-950/50 p-5">{children}</div>
    </div>
  )
}

// --- Detail Modal ---
function TipDetailModal({ tip, onClose }: { tip: Tip; onClose: () => void }) {
  const { title, content, coverImage, author, publishedAt, categorySlug } = tip
  const category = CATEGORIES.find(c => c.slug === categorySlug)

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        role="button"
        tabIndex={0}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm cursor-default"
        onClick={onClose}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
      />
      <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0a0a16] border border-white/10 shadow-2xl animate-in fade-in zoom-in-95 duration-300">

        {/* Header Image */}
        {coverImage && (
          <div className="relative h-64 w-full sm:h-80">
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a16] to-transparent z-10" />
            <img src={coverImage} alt={title} className="h-full w-full object-cover" />
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {!coverImage && (
           <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white/5 text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
        )}

        {/* Content */}
        <div className="relative z-10 p-8 pt-0 -mt-10">
          <div className="flex gap-2 mb-4">
            <Badge variant="accent">{category?.name || categorySlug}</Badge>
            <Badge variant="outline">{new Date(publishedAt).toLocaleDateString()}</Badge>
          </div>

          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
            {title}
          </h2>

          <div className="flex items-center gap-3 mb-8 pb-8 border-b border-white/5">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-sm font-bold text-white">
              {author.name.charAt(0)}
            </div>
            <div>
              <p className="text-white font-medium">{author.name}</p>
              <p className="text-gray-500 text-xs">{author.role || 'Author'}</p>
            </div>
          </div>

          <div className="prose prose-invert prose-lg max-w-none text-gray-300">
             {content ? (
                content.split('\n').map((paragraph, i) => (
                  <p key={`${i}-${paragraph.substring(0, 10)}`} className="mb-4">{paragraph}</p>
                ))
             ) : (
                <p>No content available for this tip.</p>
             )}
          </div>

        </div>
      </div>
    </div>
  )
}

// --- Main Page ---

function TipsyDashboard() {
  const [activeCategory, setActiveCategory] = React.useState('all')
  const [searchQuery] = React.useState('')
  const [selectedTip, setSelectedTip] = React.useState<Tip | null>(null)

  const filteredTips = React.useMemo(() => {
    return TIPS.filter((tip) => {
      const categoryMatch = activeCategory === 'all' || tip.categorySlug === activeCategory
      const searchMatch = tip.title.toLowerCase().includes(searchQuery.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [activeCategory, searchQuery])

  // Get current category definition
  const currentCategory = activeCategory === 'all'
    ? { name: 'Discover', description: 'Explore all tips' }
    : CATEGORIES.find(c => c.slug === activeCategory) || { name: activeCategory, description: '' }

  return (
    <div className="min-h-screen bg-[#050510] text-slate-200 selection:bg-cyan-500/30 font-sans">

      {/* Detail View Overlay */}
      {selectedTip && (
        <TipDetailModal tip={selectedTip} onClose={() => setSelectedTip(null)} />
      )}

      <main className="container mx-auto px-4 md:px-6 py-8 pt-20">

        {/* Category Chips */}
        <div className="flex items-center gap-3 overflow-x-auto pb-6 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={cn(
              'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
              activeCategory === 'all'
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/20'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
            )}
          >
            <Flame className="w-4 h-4" />
            Discover
          </button>
          {CATEGORIES.map((cat) => {
             const Icon = cat.icon || Sparkles
             return (
              <button
                type="button"
                key={cat.id}
                onClick={() => setActiveCategory(cat.slug)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap',
                  activeCategory === cat.slug
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg shadow-purple-500/20'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/5'
                )}
              >
                <Icon className={cn("w-4 h-4", cat.color)} />
                {cat.name}
              </button>
            )
          })}
        </div>

        {/* Section Header */}
        <div className="mb-8 mt-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
           <h1 className="text-3xl font-bold text-white mb-2">{currentCategory.name}</h1>
           <p className="text-gray-400">{currentCategory.description}</p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           {filteredTips.map((tip) => {
              const category = CATEGORIES.find(c => c.slug === tip.categorySlug)
              return (
               <Card key={tip.id} onClick={() => setSelectedTip(tip)}>
                 <div className="flex flex-col h-full">
                   {tip.coverImage && (
                     <div className="mb-5 rounded-lg overflow-hidden h-40 w-full relative">
                         <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent z-10" />
                         <img
                           src={tip.coverImage}
                           alt={tip.title}
                           className="h-full w-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                         />
                     </div>
                   )}

                   <div className="flex items-center gap-2 mb-3">
                     <Badge variant="accent" className="text-[10px] uppercase tracking-wider">
                       {category?.name || tip.categorySlug}
                     </Badge>
                     <span className="text-gray-500 text-xs flex items-center gap-1">
                       <Clock className="w-3 h-3" />
                       {new Date(tip.publishedAt).toLocaleDateString()}
                     </span>
                   </div>

                   <h3 className="text-xl font-bold text-white mb-2 leading-tight group-hover:text-cyan-400 transition-colors">
                     {tip.title}
                   </h3>

                   <p className="text-gray-400 text-sm line-clamp-2 mb-4">
                     {tip.excerpt}
                   </p>

                   <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                      <span className="text-xs font-medium text-gray-400">
                         By {tip.author.name}
                      </span>
                      <div className="flex items-center gap-1 text-gray-500 text-xs">
                         <Heart className="w-3 h-3" />
                         {tip.likes}
                      </div>
                   </div>
                 </div>
               </Card>
              )
           })}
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
  )
}
