export default function ContactMe() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500">
            <h2 className="text-6xl font-bold text-white mb-4 tracking-tight">Contact <span className="text-[#ff5b00]">Me</span></h2>
            <p className="text-zinc-400 mb-16 text-xl tracking-wide">Let's get in touch!</p>
            <form className="flex flex-col gap-12 max-w-3xl">
                <div className="flex gap-12">
                    <input type="text" placeholder="Email" className="flex-1 bg-transparent border-b-2 border-zinc-800 pb-4 text-lg placeholder-[#ff5b00] focus:outline-none focus:border-[#ff5b00] text-white transition-colors" />
                    <input type="text" placeholder="Phone" className="flex-1 bg-transparent border-b-2 border-zinc-800 pb-4 text-lg placeholder-[#ff5b00] focus:outline-none focus:border-[#ff5b00] text-white transition-colors" />
                </div>
                <div className="flex gap-12">
                    <input type="text" placeholder="Name" className="flex-1 bg-transparent border-b-2 border-zinc-800 pb-4 text-lg placeholder-[#ff5b00] focus:outline-none focus:border-[#ff5b00] text-white transition-colors" />
                    <input type="text" placeholder="Adress" className="flex-1 bg-transparent border-b-2 border-zinc-800 pb-4 text-lg placeholder-[#ff5b00] focus:outline-none focus:border-[#ff5b00] text-white transition-colors" />
                </div>
                <input type="text" placeholder="Content" className="w-full bg-transparent border-b-2 border-zinc-800 pb-24 text-lg placeholder-[#ff5b00] focus:outline-none focus:border-[#ff5b00] text-white transition-colors" />
                <button type="submit" className="bg-[#ff5b00] text-black font-black py-5 px-20 rounded-[20px] w-fit hover:bg-[#e05000] transition-all shadow-xl shadow-[#ff5b00]/20 text-xl tracking-widest">
                    Submit
                </button>
            </form>
        </div>
    )
}