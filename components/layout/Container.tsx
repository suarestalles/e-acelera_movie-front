import { ReactNode } from "react";

interface Props {
    children: ReactNode
}

export function Container({ children }: Props) {
    return (
        <main className="mx-auto max-w-6x1 px-6 py-8">
            {children}
        </main>
    )
}