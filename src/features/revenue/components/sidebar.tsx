/** biome-ignore-all lint/a11y/useButtonType: sidebar buttons */
import Image from "next/image"

export default function Sidebar() {
  return (
    <aside className="fixed left-6 top-[220px] w-12 h-[192px] flex flex-col items-center shadow-custom-2 rounded-[100px] py-4 justify-between z-40">
      <button className="">
        <Image src="/assets/icons/ProductIcon1.svg" alt="Product 1" width={24} height={24} />
      </button>
      <button className="">
        <Image src="/assets/icons/ProductIcons2.svg" alt="Product 2" width={24} height={24} />
      </button>
      <button className="">
        <Image src="/assets/icons/ProductIcons3.svg" alt="Product 3" width={24} height={24} />
      </button>
      <button className="">
        <Image src="/assets/icons/ProductIcons4.svg" alt="Product 4" width={24} height={24} />
      </button>
    </aside>
  )
}
