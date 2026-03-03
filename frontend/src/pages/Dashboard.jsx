import StatCard from "../components/StatCard"
import ScanTable from "../components/ScanTable"
import { severityStats, scans } from "../data/mockData"

function Dashboard() {
  return (
    <div className="flex flex-col gap-8">

      <h2 className="text-2xl font-bold">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {severityStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <ScanTable scans={scans} />

    </div>
  )
}

export default Dashboard