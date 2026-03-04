import { useState, useMemo, useRef, useEffect } from "react"
import StatCard from "../components/StatCard"
import ScanTable from "../components/ScanTable"
import { severityStats, scans } from "../data/mockData"

function Dashboard() {
  const [search, setSearch] = useState("")
  const [showToast, setShowToast] = useState(false)

  const [showFilter, setShowFilter] = useState(false)
  const [showColumns, setShowColumns] = useState(false)

  const [activeStatuses, setActiveStatuses] = useState([])
  const [visibleColumns, setVisibleColumns] = useState({
    type: true,
    status: true,
    progress: true,
    vulnerabilities: true,
    lastScan: true
  })

  const filterRef = useRef(null)
  const columnRef = useRef(null)

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        filterRef.current &&
        !filterRef.current.contains(e.target)
      ) {
        setShowFilter(false)
      }

      if (
        columnRef.current &&
        !columnRef.current.contains(e.target)
      ) {
        setShowColumns(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const filteredScans = useMemo(() => {
    let result = scans

    if (search.trim()) {
        const lower = search.toLowerCase()

        result = result.filter((scan) => {
        const baseData = `
            ${scan.name}
            ${scan.type}
            ${scan.status}
            ${scan.lastScan}
            ${scan.vulnerabilities.critical}
            ${scan.vulnerabilities.high}
            ${scan.vulnerabilities.medium}
            ${scan.vulnerabilities.low}
        `.toLowerCase()

        return baseData.includes(lower)
        })
    }

    if (activeStatuses.length > 0) {
        result = result.filter((scan) =>
        activeStatuses.includes(scan.status)
        )
    }

    return result
  }, [search, activeStatuses])

  const toggleStatus = (status) => {
    setActiveStatuses((prev) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    )
  }

  const toggleColumn = (key) => {
    setVisibleColumns((prev) => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  const handleNewScan = () => {
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2500)
  }

  return (
    <div className="flex flex-col gap-8 relative">

      <h2 className="text-3xl font-bold tracking-tight">
        Dashboard
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {severityStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-gray-200 dark:border-gray-800 pb-6">

        <div className="flex items-center gap-3 w-full sm:w-auto">

          <input
            type="text"
            placeholder="Search scans..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full sm:w-80 px-4 py-2.5 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-darkSurface text-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary shadow-sm"
          />

          {/* Filter */}
          <div className="relative" ref={filterRef}>
            <button
              onClick={() => setShowFilter(!showFilter)}
              className="px-4 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-darkSurface hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Filter
            </button>

            {showFilter && (
              <div className="absolute mt-2 w-40 bg-white dark:bg-darkSurface border border-gray-200 dark:border-gray-700 rounded-md shadow-lg p-3 text-sm flex flex-col gap-2 z-50">
                {["Completed", "Failed", "Scheduled"].map((status) => (
                  <label key={status} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={activeStatuses.includes(status)}
                      onChange={() => toggleStatus(status)}
                    />
                    {status}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* Columns */}
          <div className="relative" ref={columnRef}>
            <button
              onClick={() => setShowColumns(!showColumns)}
              className="px-4 py-2 text-sm rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-darkSurface hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Columns
            </button>

            {showColumns && (
              <div className="absolute mt-2 w-48 bg-white dark:bg-darkSurface border border-gray-200 dark:border-gray-700 rounded-md shadow-lg p-3 text-sm flex flex-col gap-2 z-50">
                {Object.keys(visibleColumns).map((key) => (
                  <label key={key} className="flex items-center gap-2 capitalize">
                    <input
                      type="checkbox"
                      checked={visibleColumns[key]}
                      onChange={() => toggleColumn(key)}
                    />
                    {key}
                  </label>
                ))}
              </div>
            )}
          </div>

        </div>

        <button
          onClick={handleNewScan}
          className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200"
        >
          New Scan
        </button>
      </div>

      <ScanTable scans={filteredScans} visibleColumns={visibleColumns} />

      {showToast && (
        <div className="fixed bottom-6 right-6 bg-primary text-white px-5 py-3 rounded-md shadow-lg text-sm">
          New Scan initiated (mock)
        </div>
      )}

    </div>
  )
}

export default Dashboard