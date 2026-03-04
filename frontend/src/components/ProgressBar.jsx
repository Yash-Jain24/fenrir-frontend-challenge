function ProgressBar({ value }) {
  return (
    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
      <div
        className="bg-primary shadow-[0_0_6px_rgba(12,200,168,0.4)] h-2 rounded-full"
        style={{ width: `${value}%` }}
      />
    </div>
  )
}

export default ProgressBar