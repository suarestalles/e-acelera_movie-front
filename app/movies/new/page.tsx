"use client"

import { NavBar } from "@/components/layout/Navbar";
import { MovieForm } from "@/components/movie/MovieForm";
import { MovieFormData } from "@/schemas/movie.schema";
import { movieService } from "@/services/movie.service";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function NewMoviePage() {

    const router = useRouter()

    async function handleCreateMovie(data: MovieFormData) {
        console.log('TESTING')
        await toast.promise(
            movieService.create(data),
            {
                loading: "Registering movie...",
                success: "Movie successfullt registered!",
                error: "Error to register movie."
            }
        )
        router.push("/")
    }

    return (
        <>
            <NavBar/>
            <main className="flex flex-col mt-8">
                <MovieForm
                    title="New Movie"
                    onSubmit={handleCreateMovie}
                />
            </main>
        </>
    )
} 