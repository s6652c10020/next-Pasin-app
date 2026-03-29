export default function Home() {
  return (
    <div className="flex flex-col justify-center h-full animate-in fade-in duration-500 py-10">
      <h2 className="text-3xl text-zinc-300 mb-8 font-medium tracking-tight">Lets Work <span className="text-[#ff5b00]">Together !</span></h2>
      <h1 className="text-7xl font-bold mb-10 leading-[1.1] text-white tracking-tight">
        Hi From <span className="text-[#ff5b00]">Pasin</span> ,<br />
        Data Analyst &<br />
        Low-Code Web Developer
      </h1>
      <p className="text-zinc-500 text-lg max-w-2xl mb-16 leading-relaxed tracking-wide">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto maxime tempora at neque a adipisci nulla voluptatem? Mollitia, officiis, architecto earum voluptates obcaecati corrupti voluptatem.
      </p>
      <div className="flex gap-32">
        <div className="flex flex-col gap-2">
          <h3 className="text-7xl font-light text-[#ff5b00]">3+</h3>
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 font-bold leading-tight">Years of<br />Experience</p>
        </div>
        <div className="flex flex-col gap-2">
          <h3 className="text-7xl font-light text-[#ff5b00]">10+</h3>
          <p className="text-sm uppercase tracking-[0.2em] text-zinc-500 font-bold leading-tight">Projects<br />Completed</p>
        </div>
      </div>
    </div>
  )
}