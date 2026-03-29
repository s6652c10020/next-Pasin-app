import { Libre_Franklin } from 'next/font/google'
import './globals.css'
import Sidebar from '../components/Sidebar' // เช็คชื่อไฟล์จริงของนายด้วยนะ
import Navbar from '../components/Navbar'

const libre = Libre_Franklin({ subsets: ['latin'] })

export const metadata = {
  title: 'Midterm Project - Pasin',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${libre.className} bg-[#080808] text-white min-h-screen flex items-center justify-center p-4`}>

        {/* กล่องดำหลัก: ใช้ Flex Row แบ่ง 3 ส่วน */}
        <div className="flex flex-row w-full max-w-[1450px] h-[900px] bg-[#0c0c0c] rounded-[60px] p-10 relative shadow-2xl border border-zinc-900 mx-auto overflow-hidden items-stretch transition-all">

          {/* ฝั่งซ้าย: Profile Card ล็อคขนาด 350px */}
          <aside className="w-[350px] flex-shrink-0 h-full">
            <Sidebar />
          </aside>

          {/* ตรงกลาง: เพิ่ม px-16 เพื่อดันเนื้อหาให้ออกห่างจาก Profile Card */}
          <main className="flex-1 px-16 overflow-y-auto custom-scrollbar flex flex-col justify-center min-w-0 transition-all">
            <div className="w-full py-10">
              {children}
            </div>
          </main>

          {/* ฝั่งขวา: Navbar */}
          <nav className="w-[100px] flex-shrink-0 flex items-center justify-center h-full">
            <Navbar />
          </nav>

        </div>
      </body>
    </html>
  )
}