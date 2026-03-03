function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
      <div
        className="bg-primary h-2 rounded-full"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export default ProgressBar