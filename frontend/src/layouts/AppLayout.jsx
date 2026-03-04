import { useState } from "react"
import { Outlet, NavLink } from "react-router-dom"
import { useTheme } from "../hooks/useTheme"

function AppLayout() {
  const { toggleTheme, theme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-darkBg">

      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-darkSurface border-r border-gray-200 dark:border-gray-700 p-6 hidden md:flex flex-col">
        <h2 className="text-xl font-bold mb-8 text-primary">
          Fenrir
        </h2>

        <nav className="flex flex-col gap-3">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-primary text-white"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/scan/1"
            className={({ isActive }) =>
              `px-3 py-2 rounded-md text-sm font-medium ${
                isActive
                  ? "bg-primary text-white"
                  : "text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
              }`
            }
          >
            Scan Detail
          </NavLink>
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 dark:text-gray-400">
          User Profile
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <header className="h-16 bg-white dark:bg-darkSurface border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6">
          <h1 className="text-xl font-semibold tracking-tight text-gray-800 dark:text-gray-100">
            Security Platform
          </h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden mr-4"
            >
            ☰
          </button>

          <button
            onClick={toggleTheme}
            className="px-4 py-2 bg-primary text-white rounded-md text-sm"
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </header>

        {/* Page Content */}
        <main className="flex-1 px-8 py-6 bg-gray-100 dark:bg-darkBg text-gray-900 dark:text-gray-100">
          <div className="animate-fadeIn">
          <Outlet />
          </div>
        </main>

      </div>
    </div>
  )
}

export default AppLayout