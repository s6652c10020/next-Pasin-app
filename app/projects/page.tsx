export default function Projects() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500">
            <h2 className="text-3xl text-zinc-300 mb-8 font-medium tracking-tight">Featured <span className="text-[#ff5b00]">Projects</span></h2>
            <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">Manage Task App - fullstack web development</h3>
            <p className="text-zinc-500 text-lg mb-12 max-w-3xl leading-relaxed tracking-wide">
                Here's my latest project built with Next.js and Laravel, using TailwindCSS on the front-end. Watch the video to see the responsive landing page in action!
            </p>
            <div className="w-full max-w-4xl h-[400px] bg-white rounded-[40px] relative overflow-hidden flex items-center justify-center shadow-2xl">
                <div className="w-24 h-16 bg-[#ff5b00] rounded-2xl flex items-center justify-center cursor-pointer z-10 hover:scale-110 transition shadow-lg shadow-[#ff5b00]/40">
                    <div className="w-0 h-0 border-t-[12px] border-t-transparent border-l-[20px] border-l-white border-b-[12px] border-b-transparent ml-1"></div>
                </div>
            </div>
        </div>
    )
}