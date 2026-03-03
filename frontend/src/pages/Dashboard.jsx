import StatCard from "../components/StatCard"
import { severityStats } from "../data/mockData"

function Dashboard() {
  return (
    <div className="flex flex-col gap-6">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      {/* Severity Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {severityStats.map((stat) => (
          <StatCard
            key={stat.label}
            label={stat.label}
            count={stat.count}
            change={stat.change}
            color={stat.color}
          />
        ))}
      </div>

    </div>
  )
}

export default Dashboard