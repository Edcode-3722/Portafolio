const HobbyCard = ({ label, time }) => (
  <div className="bg-gray-50 dark:bg-[#121212] border border-gray-200 dark:border-gray-800 p-6 rounded-xl">
    <p className="text-gray-500 text-sm mb-1">{label} (PB)</p>
    <p className="text-2xl font-bold text-gray-900 dark:text-white font-mono">{time}</p>
  </div>
);

export default HobbyCard;