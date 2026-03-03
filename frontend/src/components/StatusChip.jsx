function StatusChip({ status }) {
  const styles = {
    Completed: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
    Failed: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
    Scheduled: "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300"
  }

  return (
    <span className={`px-2 py-1 text-xs rounded-full font-medium ${styles[status]}`}>
      {status}
    </span>
  )
}

export default StatusChip