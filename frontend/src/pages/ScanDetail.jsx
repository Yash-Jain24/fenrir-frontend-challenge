import { useParams } from "react-router-dom"

function ScanDetail() {
  const { id } = useParams()

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">
        Scan Detail: {id}
      </h2>
      <p className="text-gray-600">
        Active scan console and findings will appear here.
      </p>
    </div>
  )
}

export default ScanDetail