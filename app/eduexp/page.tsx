export default function EducationExperience() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500">
            <h2 className="text-6xl font-bold mb-16 text-white tracking-tight">
                Education & <span className="text-[#ff5b00]">Experience</span>
            </h2>
            <div className="space-y-12">
                <div className="flex flex-col gap-2">
                    <p className="text-[#ff5b00] text-xl font-medium tracking-wider">2024 - Present</p>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-white tracking-tight">Data Analyst</h3>
                        <p className="text-zinc-500 text-lg font-medium ml-1">Phanvadee Co.,Ltd.</p>
                        <h3 className="text-2xl font-bold text-white tracking-tight mt-6">Low-Code Web Developer</h3>
                        <p className="text-zinc-500 text-lg font-medium ml-1">Phanvadee Co.,Ltd.</p>
                        <h3 className="text-2xl font-bold text-white tracking-tight mt-6">Photographer & Graphic Designer</h3>
                        <p className="text-zinc-500 text-lg font-medium ml-1">Phanvadee Co.,Ltd.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-zinc-500 text-xl font-medium tracking-wider">2023 - 2024</p>
                    <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-white tracking-tight">Admin Store Online</h3>
                        <p className="text-zinc-500 text-lg font-medium ml-1">Phanvadee Co.,Ltd.</p>
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="text-zinc-500 text-xl font-medium tracking-wider">2016 - 2023</p>
                    <div className="space-y-2">
                        {/* เพิ่มข้อมูลการศึกษาหรือการทำงานตรงนี้ได้เลย */}
                        <h3 className="text-2xl font-bold text-white tracking-tight"></h3>
                        <p className="text-zinc-500 text-lg font-medium ml-1"></p>
                    </div>
                </div>
            </div>
        </div>
    )
}