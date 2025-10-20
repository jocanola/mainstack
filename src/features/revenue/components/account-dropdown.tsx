"use client"

import { useState, useRef, useEffect } from "react"

export default function AccountDropdown() {
  const [isOpen, setIsOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  const menuItems = [
    { icon: "⚙️", label: "Settings" },
    { icon: "🛍️", label: "Purchase History" },
    { icon: "🤝", label: "Refer and Earn" },
    { icon: "🔌", label: "Integrations" },
    { icon: "🐛", label: "Report Bug" },
    { icon: "🔄", label: "Switch Account" },
    { icon: "🚪", label: "Sign Out" },
  ]

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm font-bold hover:bg-gray-800 transition-colors"
      >
        OJ
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
          {/* User Info */}
          <div className="px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center font-bold text-sm">
                OJ
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Olivier Jones</p>
                <p className="text-gray-500 text-xs">olivierjones@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="py-1">
            {menuItems.map((item, index) => (
              <button
                key={index}
                className="w-full px-4 py-2 flex items-center gap-3 text-gray-700 hover:bg-gray-50 transition-colors text-sm"
              >
                <span className="text-base">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
