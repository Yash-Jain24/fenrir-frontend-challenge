import { useParams } from "react-router-dom"
import { useState } from "react"
import { scanDetails } from "../data/mockData"

function ScanDetail() {
  const { id } = useParams()
  const scanDetail = scanDetails[id]

  if (!scanDetail) {
    return (
        <div className="text-red-500">
        Scan not found
        </div>
    )
  }
  const [activeTab, setActiveTab] = useState("Activity Log")

  const steps = ["Spidering", "Mapping", "Testing", "Validating", "Reporting"]

  const currentStepIndex = steps.indexOf(scanDetail.step)

  return (
    <div className="flex flex-col gap-8">

      {/* Top Section */}
      <div className="flex flex-col lg:flex-row gap-8 items-start">

        {/* Circular Progress */}
        <div className="relative w-32 h-32">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              strokeWidth="8"
              stroke="#e5e7eb"
              fill="transparent"
            />
            <circle
              cx="64"
              cy="64"
              r="56"
              strokeWidth="8"
              stroke="#0CC8A8"
              fill="transparent"
              strokeDasharray={2 * Math.PI * 56}
              strokeDashoffset={
                2 * Math.PI * 56 * (1 - scanDetail.progress / 100)
              }
              strokeLinecap="round"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center text-lg font-bold">
            {scanDetail.progress}%
          </div>
        </div>

        {/* Step Tracker */}
        <div className="flex flex-col gap-4 flex-1">
          <div className="flex justify-between text-sm font-medium">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`flex-1 text-center ${
                  index <= currentStepIndex
                    ? "text-primary"
                    : "text-gray-400"
                }`}
              >
                {step}
              </div>
            ))}
          </div>

          <div className="h-1 bg-gray-200 dark:bg-gray-700 rounded-full">
            <div
              className="h-1 bg-primary rounded-full"
              style={{
                width: `${((currentStepIndex + 1) / steps.length) * 100}%`
              }}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-3 mt-4">
        <button
            onClick={() => alert("Report exported (mock)")}
            className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
        >
            Export Report
        </button>

        <button
            onClick={() => alert("Scan stopped (mock)")}
            className="px-4 py-2 bg-red-500 text-white rounded-md text-sm hover:opacity-90"
        >
            Stop Scan
        </button>
        </div>

      {/* Metadata */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 text-sm">
        {Object.entries(scanDetail.metadata).map(([key, value]) => (
          <div
            key={key}
            className="bg-white dark:bg-darkSurface border border-gray-200 dark:border-gray-700 p-4 rounded-md"
          >
            <div className="text-gray-500 dark:text-gray-400 capitalize">
              {key}
            </div>
            <div className="font-medium mt-1">
              {value}
            </div>
          </div>
        ))}
    </div>

      {/* Console + Findings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* Console */}
        <div className="bg-black text-green-400 p-6 rounded-xl flex flex-col gap-4 border border-gray-800 shadow-inner">
          <div className="flex gap-4 text-sm">
            {["Activity Log", "Verification Loops"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${
                  activeTab === tab
                    ? "text-primary"
                    : "text-gray-400"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="text-xs font-mono flex flex-col gap-2 max-h-64 overflow-y-auto">
            {scanDetail.consoleLogs.map((log, index) => {
                const parts = log.split(" ")
                return (
                    <div key={index}>
                    <span className="text-gray-500 mr-2">
                        {parts[0]}
                    </span>
                    <span>
                        {parts.slice(1).map((word, i) => {
                        if (word.startsWith("/"))
                            return (
                            <span key={i} className="text-primary">
                                {word}{" "}
                            </span>
                            )
                        if (word.toLowerCase().includes("injection"))
                            return (
                            <span key={i} className="text-red-400">
                                {word}{" "}
                            </span>
                            )
                        return word + " "
                        })}
                    </span>
                    </div>
                )
            })}
          </div>
        </div>

        {/* Findings */}
        <div className="flex flex-col gap-4">
          {scanDetail.findings.map((finding) => (
            <div
              key={finding.id}
              className="bg-white dark:bg-darkSurface border border-gray-200 dark:border-gray-800 p-5 rounded-xl hover:shadow-md transition"
            >
              <div className="flex justify-between items-center">
                <span
                    className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        finding.severity === "Critical"
                        ? "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
                        : finding.severity === "High"
                        ? "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300"
                        : "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
                    }`}
                >
                    {finding.severity}
                </span>

                <span className="text-xs text-gray-500">
                  {finding.time}
                </span>
              </div>

              <div className="font-semibold">
                {finding.title}
              </div>

              <div className="text-primary text-sm">
                {finding.path}
              </div>

              <div className="text-sm text-gray-600 dark:text-gray-400">
                {finding.description}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div className="bg-white dark:bg-darkSurface border border-gray-200 dark:border-gray-700 p-4 rounded-md flex justify-between text-sm">
        <span>Sub-agents: 4</span>
        <span>Parallel Executions: 2</span>
        <span>Operations: 342</span>
        <span>Critical: 1 | High: 1</span>
      </div>

    </div>
  )
}

export default ScanDetail