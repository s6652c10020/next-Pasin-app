export default function AboutMe() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500 py-10">

            <h2 className="text-2xl text-zinc-400 mb-6 font-medium tracking-tight">
                About <span className="text-[#ff5b00]">Me</span>
            </h2>


            <h1 className="text-5xl font-bold mb-8 leading-[1.3] text-white max-w-3xl tracking-tight">
                I find fulfillment in blending visual design with the power of coding to create meaningful experiences.
            </h1>


            <p className="text-zinc-500 text-lg max-w-2xl leading-relaxed tracking-wide font-light">
                "Data Analyst with 1 year of experience specializing in data-driven solutions and Low-Code automation.
                I focus on streamlining manual workflows into automated systems to improve accuracy, speed,
                and organizational efficiency through insightful dashboards."
            </p>
        </div>
    )
}