import { FiCode, FiGlobe, FiPenTool } from 'react-icons/fi'

export default function Specializations() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500">
            <h2 className="text-6xl font-bold mb-12 text-white tracking-tight">My <span className="text-[#ff5b00]">Specializations</span></h2>
            <div className="flex flex-col gap-8 w-full max-w-4xl">
                <div className="border border-zinc-800 rounded-[40px] p-10 hover:border-[#ff5b00] transition group flex justify-between items-start">
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Front end-developer</h3>
                        <p className="text-lg text-zinc-500 leading-relaxed tracking-wide">Front-end is where I weave code and creativity to shape captivating and user-centric digital experiences.</p>
                    </div>
                    <FiCode className="text-[#ff5b00] text-5xl" />
                </div>
                <div className="border border-[#ff5b00] rounded-[40px] p-10 flex justify-between items-start bg-[#ff5b00]/5">
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">UI/UX Designer</h3>
                        <p className="text-lg text-zinc-500 leading-relaxed tracking-wide">UI/UX design is my palette for blending art and user psychology into seamless and delightful interactions.</p>
                    </div>
                    <FiGlobe className="text-[#ff5b00] text-5xl" />
                </div>
                <div className="border border-zinc-800 rounded-[40px] p-10 hover:border-[#ff5b00] transition group flex justify-between items-start">
                    <div className="max-w-2xl">
                        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Graphic designer</h3>
                        <p className="text-lg text-zinc-500 leading-relaxed tracking-wide">As a graphic designer, I transform ideas into visually striking and impactful designs.</p>
                    </div>
                    <FiPenTool className="text-[#ff5b00] text-5xl" />
                </div>
            </div>
        </div>
    )
}