const BlogItem = ({ title, readTime }) => (
  <div className="flex items-center gap-4 text-text-secondary dark:text-[#d1d5db] hover:text-text-primary dark:hover:text-white group cursor-pointer mb-6 transition-all ml-1">
    <span className="text-accent-yellow dark:text-dark-accent-yellow text-xl">🔖</span>
    <p className="text-lg font-medium border-b border-transparent group-hover:border-current">{title}</p>
    <span className="text-gray-400 dark:text-gray-600 text-xs font-mono">▶ ({readTime} Read)</span>
  </div>
);
export default BlogItem;