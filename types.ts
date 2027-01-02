import { ReactNode } from "react";

export interface ChildrenInterface {
    children: ReactNode
}

export interface ContextInterface {
    params: Promise<{ id: string }>
}