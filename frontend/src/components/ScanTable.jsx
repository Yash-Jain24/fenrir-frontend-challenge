import { useNavigate } from "react-router-dom"
import StatusChip from "./StatusChip"
import ProgressBar from "./ProgressBar"
import VulnerabilityBadges from "./VulnerabilityBadges"

function ScanTable({ scans, visibleColumns }) {
  const navigate = useNavigate()

  return (
    <div className="bg-white dark:bg-darkSurface rounded-xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm">
      <table className="w-full text-left">
        <thead className="bg-gray-50 dark:bg-gray-900 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
          <tr>
            <th className="px-6 py-4">Scan Name</th>
            {visibleColumns?.type && <th className="px-6 py-4">Type</th>}
            {visibleColumns?.status && <th className="px-6 py-4">Status</th>}
            {visibleColumns?.progress && <th className="px-6 py-4">Progress</th>}
            {visibleColumns?.vulnerabilities && <th className="px-6 py-4">Vulnerabilities</th>}
            {visibleColumns?.lastScan && <th className="px-6 py-4">Last Scan</th>}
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

              {visibleColumns?.type && (
                <td className="px-6 py-4">{scan.type}</td>
              )}

              {visibleColumns?.status && (
                <td className="px-6 py-4">
                  <StatusChip status={scan.status} />
                </td>
              )}

              {visibleColumns?.progress && (
                <td className="px-6 py-4 w-40">
                  <ProgressBar value={scan.progress} />
                </td>
              )}

              {visibleColumns?.vulnerabilities && (
                <td className="px-6 py-4">
                  <VulnerabilityBadges data={scan.vulnerabilities} />
                </td>
              )}

              {visibleColumns?.lastScan && (
                <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                  {scan.lastScan}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default ScanTable