import SkillCircle from '@/components/SkillCircle'
import { FaReact, FaFigma, FaHtml5, FaJs, FaGithub } from "react-icons/fa"
import { SiNextdotjs } from "react-icons/si"

export default function Skills() {
    return (
        <div className="flex flex-col justify-center h-full animate-in fade-in duration-500">
            <h2 className="text-3xl text-zinc-300 mb-12 font-medium tracking-tight">My <span className="text-[#ff5b00]">Skills</span></h2>
            <div className="grid grid-cols-4 place-items-center gap-y-16 gap-x-12 max-w-4xl">
                <SkillCircle icon={<FaReact />} percentage="60%" name="React" isActive={true} />
                <SkillCircle icon={<FaFigma />} percentage="85%" name="Figma" />
                <SkillCircle icon={<FaHtml5 />} percentage="80%" name="HTML/CSS" />
                <SkillCircle icon={<SiNextdotjs />} percentage="80%" name="Next.js" />
                <SkillCircle icon={<FaJs />} percentage="60%" name="Java Script" />
                <SkillCircle icon={<FaGithub />} percentage="90%" name="GitHub" />
            </div>
        </div>
    )
}