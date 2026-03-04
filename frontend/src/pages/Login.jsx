import { useNavigate } from "react-router-dom"
import { useState } from "react"

function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    terms: false
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.terms) return
    navigate("/dashboard")
  }

  return (
    <div className="min-h-screen flex">

      {/* Left Section */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-black via-gray-900 to-[#111827] text-white p-16 flex-col justify-between">
        
        <div>
          <h1 className="text-4xl font-bold mb-4">
            Fenrir Security
          </h1>
          <p className="text-gray-400 text-lg">
            Intelligent automated penetration testing for modern enterprises.
          </p>
        </div>

        <div className="space-y-4 text-gray-300">
          <div>• Continuous vulnerability detection</div>
          <div>• Real-time threat visibility</div>
          <div>• AI-powered exploit validation</div>
          <div>• Enterprise-grade compliance reporting</div>
        </div>

        <div className="text-gray-500 text-sm">
          © 2026 Fenrir Security Private Limited
        </div>
      </div>

      {/* Right Section */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 dark:bg-darkBg p-6">
        
        <div className="w-full max-w-md bg-white dark:bg-darkSurface p-10 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-800">

          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
            Create Account
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">

            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                required
              />
            </div>

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
              required
            />

            <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <input
                type="checkbox"
                name="terms"
                checked={form.terms}
                onChange={handleChange}
              />
              I agree to the Terms & Conditions
            </label>

            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded-md font-medium hover:opacity-90 transition"
            >
              Create Account
            </button>

          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
            <span className="text-sm text-gray-400">OR</span>
            <div className="flex-1 h-px bg-gray-300 dark:bg-gray-700" />
          </div>

          {/* Social Buttons */}
          <div className="flex gap-3">
            <button className="flex-1 border border-gray-300 dark:border-gray-700 py-2 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
              Apple
            </button>
            <button className="flex-1 border border-gray-300 dark:border-gray-700 py-2 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
              Google
            </button>
            <button className="flex-1 border border-gray-300 dark:border-gray-700 py-2 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-800">
              Meta
            </button>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Login