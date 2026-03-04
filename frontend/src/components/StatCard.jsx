function StatCard({ label, count, change, color }) {
  const colorMap = {
    red: "text-red-500",
    orange: "text-orange-500",
    yellow: "text-yellow-500",
    green: "text-green-500"
  }

  return (
    <div className="bg-white dark:bg-darkSurface p-5 rounded-lg border border-gray-200 dark:border-gray-800 flex flex-col gap-2 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200">
      <span className={`text-sm font-medium ${colorMap[color]}`}>
        {label}
      </span>
      <span className="text-2xl font-bold">
        {count}
      </span>
      <span className="text-sm text-gray-500 dark:text-gray-400">
        {change} from last scan
      </span>
    </div>
  )
}

export default StatCard