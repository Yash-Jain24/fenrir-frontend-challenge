export const severityStats = [
  {
    label: "Critical",
    count: 12,
    change: "+8%",
    color: "red"
  },
  {
    label: "High",
    count: 27,
    change: "+3%",
    color: "orange"
  },
  {
    label: "Medium",
    count: 54,
    change: "-2%",
    color: "yellow"
  },
  {
    label: "Low",
    count: 103,
    change: "+1%",
    color: "green"
  }
]

export const scans = [
  {
    id: "1",
    name: "Web App Servers",
    type: "Greybox",
    status: "Completed",
    progress: 100,
    vulnerabilities: { critical: 3, high: 8, medium: 12, low: 20 },
    lastScan: "4d ago"
  },
  {
    id: "2",
    name: "IoT Devices",
    type: "Blackbox",
    status: "Failed",
    progress: 35,
    vulnerabilities: { critical: 1, high: 2, medium: 4, low: 5 },
    lastScan: "2d ago"
  },
  {
    id: "3",
    name: "Internal Network",
    type: "Whitebox",
    status: "Scheduled",
    progress: 0,
    vulnerabilities: { critical: 0, high: 0, medium: 0, low: 0 },
    lastScan: "1h ago"
  }
]