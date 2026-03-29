import Image from 'next/image'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaGoogle } from 'react-icons/fa'

export default function Sidebar() {
    return (
        <div className="w-full h-full bg-[#161616] rounded-[35px] p-8 flex flex-col items-center border border-zinc-800 overflow-hidden shadow-2xl">
            {/* 1. Logo ชื่อ: เพิ่ม px-6 เพื่อดันชื่อเข้ามาจากขอบซ้าย */}
            <div className="w-full text-3xl font-bold mb-10 tracking-tight text-white px-6">
                <span className="text-[#ff5b00]">P</span>asin
            </div>

            {/* 2. รูปโปรไฟล์: ปรับขนาดให้สมดุล 240px */}
            <div className="w-[240px] h-[240px] bg-white rounded-[40px] mb-10 overflow-hidden relative shadow-2xl flex-shrink-0">
                <Image src="/profile.png" alt="Profile" fill className="object-cover" priority />
            </div>

            {/* 3. ข้อมูลตัวหนังสือ: ปรับ tracking ให้ดูโปร่งขึ้น */}
            <div className="text-center w-full mb-10 flex-shrink-0">
                <p className="text-zinc-200 font-bold tracking-[0.2em] text-lg mb-4">STU ID: 6652C10020</p>
                <p className="text-sm text-zinc-500 uppercase tracking-[0.2em] font-bold leading-relaxed whitespace-pre-line">
                    DATA ANALYST{"\n"}&{"\n"}LOW-CODE DEVELOPER
                </p>
            </div>

            {/* 4. Social Icons */}
            <div className="flex w-full justify-center gap-6 mb-12 text-2xl text-zinc-400 flex-shrink-0">
                <FaFacebook className="hover:text-[#ff5b00] cursor-pointer transition-all hover:scale-125" />
                <FaTwitter className="hover:text-[#ff5b00] cursor-pointer transition-all hover:scale-125" />
                <FaInstagram className="hover:text-[#ff5b00] cursor-pointer transition-all hover:scale-125" />
                <FaLinkedin className="hover:text-[#ff5b00] cursor-pointer transition-all hover:scale-125" />
                <FaGoogle className="hover:text-[#ff5b00] cursor-pointer transition-all hover:scale-125" />
            </div>

            {/* 5. ปุ่ม Hire Me: เพิ่ม py-6 ให้ปุ่มหนาขึ้น และ text-xl ให้ตัวหนังสือใหญ่ขึ้น */}
            <button className="w-full bg-[#ff5b00] hover:bg-[#ff7b30] text-black font-black py-6 rounded-[25px] mt-auto transition-all text-xl tracking-[0.15em] shadow-lg shadow-[#ff5b00]/10 flex-shrink-0 active:scale-95">
                HIRE ME !
            </button>
        </div>
    )
}