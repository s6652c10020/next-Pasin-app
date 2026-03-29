import { ReactNode } from "react"

interface Props {
    icon: ReactNode
    percentage: string
    name: string
    isActive?: boolean
}

export default function SkillCircle({ icon, percentage, name, isActive }: Props) {
    return (
        <div className="flex flex-col items-center gap-4">
            <div className={`w-[110px] h-[150px] rounded-[60px] border-2 flex flex-col items-center justify-center gap-4 transition-all ${isActive ? 'border-[#ff5b00] bg-[#ff5b00]/5' : 'border-zinc-800'}`}>
                <div className={`text-[50px] ${isActive ? 'text-[#ff5b00]' : 'text-white'}`}>
                    {icon}
                </div>
                <div className="text-sm font-bold text-[#ff5b00]">
                    {percentage}
                </div>
            </div>
            <p className="text-xs uppercase tracking-wider text-zinc-400 font-medium">{name}</p>
        </div>
    )
}