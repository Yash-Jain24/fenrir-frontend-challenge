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

export const scanDetails = {
  "1": {
    id: "1",
    progress: 42,
    step: "Testing",
    metadata: {
      type: "Greybox",
      targets: "helpdesk.democorp.com",
      startedAt: "09:00 AM",
      credentials: "Yes",
      files: "3",
      checklists: "OWASP Top 10"
    },
    consoleLogs: [
      "09:00:00 Starting spidering phase...",
      "09:01:12 Discovered endpoint /api/login",
      "09:03:22 Testing authentication bypass...",
      "09:05:44 SQL Injection payload injected",
      "09:06:12 Response delay detected"
    ],
    findings: [
      {
        id: "f1",
        severity: "Critical",
        time: "09:06:12",
        title: "SQL Injection in Login Endpoint",
        path: "/api/login",
        description: "Time-based blind SQL injection vulnerability confirmed."
      }
    ]
  },

  "2": {
    id: "2",
    progress: 78,
    step: "Validating",
    metadata: {
      type: "Blackbox",
      targets: "iot.internal",
      startedAt: "08:15 AM",
      credentials: "No",
      files: "1",
      checklists: "Custom IoT Rules"
    },
    consoleLogs: [
      "08:15:00 Starting blackbox scan...",
      "08:18:42 Port 8080 open",
      "08:22:11 Weak authentication detected"
    ],
    findings: [
      {
        id: "f2",
        severity: "High",
        time: "08:22:11",
        title: "Weak Authentication Mechanism",
        path: "/device/auth",
        description: "Authentication bypass possible via replay attack."
      }
    ]
  },

  "3": {
    id: "3",
    progress: 12,
    step: "Spidering",
    metadata: {
      type: "Whitebox",
      targets: "internal.network",
      startedAt: "10:30 AM",
      credentials: "Yes",
      files: "5",
      checklists: "Internal Audit"
    },
    consoleLogs: [
      "10:30:00 Starting whitebox scan...",
      "10:31:12 Crawling internal endpoints..."
    ],
    findings: []
  }
}
