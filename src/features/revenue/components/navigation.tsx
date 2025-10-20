/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
"use client"
import Image from "next/image"
import AccountDropdown from "./account-dropdown"
import AppsDropdown from "./apps-dropdown"

export default function Navigation() {

  return (
    <nav className="h-16 rounded-[100px] font-semibold bg-white fixed top-0 left-0 right-0 z-50 shadow-custom-2 mx-6 mt-6">
      <div className="px-8 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center">
          <Image src="/assets/icons/mainstack-logo.svg" alt="Logo" width={36} height={36} />
        </div>

        {/* Center Menu */}
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2 text-[#56616B] hover:text-black text-base">
            <Image src="/assets/icons/widgets.svg" alt="Home" width={20} height={20} />
            <span>Home</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-[#56616B] hover:text-black text-base">
            <Image src="/assets/icons/insert_chart.svg" alt="Analytics" width={20} height={20} />
            <span>Analytics</span>
          </a>
          <a
            href="#"
            className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-base font-medium hover:bg-gray-800 transition-colors"
          >
            <Image src="/assets/icons/payments.svg" alt="Revenue" width={20} height={20} className="brightness-0 invert" />
            <span>Revenue</span>
          </a>
          <a href="#" className="flex items-center gap-2 text-[#56616B] hover:text-black text-base">
            <Image src="/assets/icons/group.svg" alt="CRM" width={20} height={20} />
            <span>CRM</span>
          </a>
          <AppsDropdown />
        </div>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-black transition-colors">
            <Image src="/assets/icons/notifications.svg" alt="Notifications" width={20} height={20} />
          </button>
          <button className="text-gray-600 hover:text-black transition-colors">
            <Image src="/assets/icons/chat.svg" alt="Chat" width={20} height={20} />
          </button>
          <button className="flex items-center h-10 gap-2 p-2 bg-[#EFF1F6] rounded-full">
            <AccountDropdown />
          <button className="text-gray-600 hover:text-black transition-colors">
            <Image src="/assets/icons/menu.svg" alt="Menu" width={24} height={24} />
          </button>
          </button>
        
        </div>
      </div>
    </nav>
  )
}
