const ExperienceItem = ({ role, period, company }) => (
  <div className="mb-12 group">
    <div className="flex items-center gap-3 text-gray-900 dark:text-white font-bold text-xl md:text-2xl">
      <span className="text-gray-400 dark:text-gray-600 text-sm">▶</span> 
      {role} {company && <span className="text-accent-yellow"> @{company}</span>}
    </div>
    <div className="text-gray-500 dark:text-gray-500 text-sm ml-8 mt-2 uppercase tracking-widest font-medium">
      {period}
    </div>
  </div>
);
export default ExperienceItem;