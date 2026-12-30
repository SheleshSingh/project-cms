import { ChildrenInterface } from "@/types"

const Card = ({ children }: ChildrenInterface) => {
    return (
        <div className="border rounded-2xl w-full shadow-xl overflow-hidden">{children}</div>
    )
}

export default Card