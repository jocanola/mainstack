"use client"

import Image from "next/image"
import { useState, useRef, useEffect } from "react"

export default function AppsDropdown() {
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

  const apps = [
    { icon: "ProductIcon1.svg", title: "Link in Bio", description: "Manage your Link in Bio" },
    { icon: "ProductIcons2.svg", title: "Store", description: "Manage your Store activities" },
    { icon: "ProductIcons3.svg", title: "Media Kit", description: "Manage your Media Kit" },
    { icon: "ProductIcons4.svg", title: "Invoicing", description: "Manage your Invoices" },
    { icon: "ProductIcons4.svg", title: "Bookings", description: "Manage your Bookings" },
  ]

  return (
    <div ref={dropdownRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 text-[#56616B] hover:text-black text-base"
      >
         <Image src="/assets/icons/widgets.svg" alt="CRM" width={20} height={20} />
        <span>Apps</span>
        
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-white rounded-[20px] shadow-custom-2  py-3 z-50">
        
         
          {/* Apps List */}
          <div className="py-1 px-6">
            {apps.map((app, index) => (
              <button
                key={`app-${index}`}
                className="w-full py-3 flex items-start gap-3 hover:border hover:border-gray-200 hover:rounded-md hover:px-2 text-left"
              >
                <div className="border border-gray-200 rounded-lg p-2"><Image src={`/assets/icons/${app.icon}`} alt="CRM" width={20} height={20} /></div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 text-sm">{app.title}</p>
                  <p className="text-gray-500 text-xs">{app.description}</p>
                </div>
                <div className="flex items-center justify-center"><Image src="/assets/icons/chevron_left.svg" alt="CRM" width={5} height={5} /></div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
