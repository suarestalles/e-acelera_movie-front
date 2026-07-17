"use client"

import { NavBar } from "@/components/layout/Navbar"
import { MovieForm } from "@/components/movie/MovieForm"
import { MovieFormData } from "@/schemas/movie.schema"
import { movieService } from "@/services/movie.service"
import { Movie } from "@/types/movie/Movie"
import { useRouter } from "next/navigation"
import { use, useEffect, useState } from "react"
import { toast } from "sonner"

interface PageProps {
    params: Promise<{
        id: string
    }>
}

export default function EditMoviePage({ params }: PageProps) {

    const [movie, setMovie] = useState<Movie | null>(null)
    const { id } = use(params)

    const router = useRouter()

    useEffect(() => {
        async function loadMovie() {
            const movie = await movieService.findById(id)
            setMovie(movie)
        }
        loadMovie()
    }, [id])
    
    async function handleUpdate(data: MovieFormData) {
        toast.promise(
            movieService.update(id, data),
            {
                loading: "Updating movie...",
                success: "Movie successfully updated!",
                error: "Error to update the movie"
            }
        )
        router.push(`/movies/${id}`)
    }

    if(!movie) {
        return <h1>Loading...</h1>
    }

    return (
        <main>
            <NavBar/>
            <main className="flex flex-col items-center pt-8">
                <MovieForm
                    key={movie.id}
                    title="Edit the Movie"
                    initialData={movie}
                    onSubmit={handleUpdate}
                />
            </main>
        </main>
    )
}