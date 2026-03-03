import { useNavigate } from "react-router-dom"
import StatusChip from "./StatusChip"
import ProgressBar from "./ProgressBar"
import VulnerabilityBadges from "./VulnerabilityBadges"

function ScanTable({ scans }) {
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-darkSurface rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-50 dark:bg-gray-800 text-xs uppercase text-gray-500 dark:text-gray-400">
          <tr>
            <th className="px-6 py-4">Scan Name</th>
            <th className="px-6 py-4">Type</th>
            <th className="px-6 py-4">Status</th>
            <th className="px-6 py-4">Progress</th>
            <th className="px-6 py-4">Vulnerabilities</th>
            <th className="px-6 py-4">Last Scan</th>
          </tr>
        </thead>
        <tbody className="text-sm">
          {scans.map((scan) => (
            <tr
              key={scan.id}
              onClick={() => navigate(`/scan/${scan.id}`)}
              className="cursor-pointer border-t border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <td className="px-6 py-4 font-medium">{scan.name}</td>
              <td className="px-6 py-4">{scan.type}</td>
              <td className="px-6 py-4">
                <StatusChip status={scan.status} />
              </td>
              <td className="px-6 py-4 w-40">
                <ProgressBar value={scan.progress} />
              </td>
              <td className="px-6 py-4">
                <VulnerabilityBadges data={scan.vulnerabilities} />
              </td>
              <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                {scan.lastScan}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ScanTable