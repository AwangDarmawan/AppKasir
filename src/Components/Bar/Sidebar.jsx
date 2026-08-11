import { X } from "lucide-react";
import { NavLink } from "react-router-dom";
import { DataSidebar } from "./DataSidebar"; 

export default function Sidebar({ openSidebar, setOpenSidebar }) {
  return (
    <>
      {/* Overlay */}
      <div
        onClick={() => setOpenSidebar(false)}
        className={`
          fixed inset-0 bg-black/50 z-40 lg:hidden
          transition-all duration-300
          ${
            openSidebar
              ? "opacity-100 visible"
              : "opacity-0 invisible"
          }
        `}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50
          h-screen w-72
          bg-slate-900 text-white
          transition-transform duration-300
          ${
            openSidebar
              ? "translate-x-0"
              : "-translate-x-full lg:translate-x-0"
          }
        `}
      >
        {/* Header */}
        <div className="h-16 border-b border-slate-700 flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-bold">
              Kasir App
            </h1>

            <p className="text-xs text-gray-400">
              Inventory Management
            </p>
          </div>

          <button
            onClick={() => setOpenSidebar(false)}
            className="lg:hidden"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu */}
        <div className="mt-6 px-4">
          <p className="text-xs uppercase text-gray-400 mb-3">
            Menu
          </p>

          <div className="space-y-2">
            {DataSidebar.map((menu) => (
              <NavLink
                key={menu.path}
                to={menu.path}
                onClick={() => setOpenSidebar(false)}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3
                  rounded-xl
                  px-4 py-3
                  transition-all duration-300
                  ${
                    isActive
                      ? "bg-indigo-600 text-white"
                      : "text-gray-300 hover:bg-slate-800"
                  }
                  `
                }
              >
                {menu.icon}

                <span>{menu.title}</span>
              </NavLink>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}