"use client"

import Link from "next/link"
import { Button } from "../ui/Button"

export function NavBar() {
    return (
        <header className="border-b border-zinc-800 bg-zinc950">
            <nav className="mx-auto flex max-w-6x1 items-center justify-between px-6 py-4">
                <Link
                    href="/"
                    className="text-xl font-bold text-white"
                >
                    🎬 Acelera Movies
                </Link>

                <Link
                    href="/movies/new"
                    >
                    <Button
                        children={"New Movie"}
                    />
                </Link>
            </nav>
        </header>
    )
}