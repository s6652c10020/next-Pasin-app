"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiHome, FiUser, FiBookOpen, FiLayers, FiBriefcase, FiCode, FiMessageSquare } from 'react-icons/fi'

export default function Navbar() {
    const pathname = usePathname()

    const menus = [
        { id: '/', icon: <FiHome /> },
        { id: '/aboutme', icon: <FiUser /> },
        { id: '/eduexp', icon: <FiBookOpen /> },
        { id: '/spec', icon: <FiLayers /> },
        { id: '/projects', icon: <FiBriefcase /> },
        { id: '/skills', icon: <FiCode /> },
        { id: '/contactme', icon: <FiMessageSquare /> },
    ]

    return (
        <div className="bg-[#161616] border border-zinc-800 rounded-full w-[80px] flex flex-col items-center justify-between py-12 h-[400px] my-auto shadow-3xl transition-all">
            {menus.map((item) => {
                const isActive = pathname === item.id
                return (
                    <Link
                        key={item.id}
                        href={item.id}
                        className={`text-2xl cursor-pointer transition-all hover:scale-125 flex items-center justify-center p-3 rounded-full ${isActive
                            ? 'text-[#ff5b00] border border-[#ff5b00]/30 bg-[#ff5b00]/5'
                            : 'text-zinc-600 hover:text-zinc-200'
                            }`}
                    >
                        {item.icon}
                    </Link>
                )
            })}
        </div>
    )
}   