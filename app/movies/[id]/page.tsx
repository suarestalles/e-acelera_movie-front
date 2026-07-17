import { NavBar } from "@/components/layout/Navbar"
import { MovieDetails } from "@/components/movie/MovieDetails"
import { DeleteMovieButton } from "@/components/movie/ui/DeleteMovieButton"
import { Button } from "@/components/ui/Button"
import { movieService } from "@/services/movie.service"
import Link from "next/link"

interface PageProps {
    params: Promise<{
        id: string
    }>
}

export default async function MoviePage({
    params
}: PageProps) {
    const { id } = await params
    const movie = await movieService.findById(id)
    if(!movie) {
        return (
            <h1>Movie not found!</h1>
        )
    }

    return (
        <main className="flex flex-col gap-4">
            <NavBar/>
            <div className="flex flex-col items-center gap-2 p-8">
                <MovieDetails
                    key={movie.id}
                    movie={movie}
                    />
                <div className="flex justify-start w-1/2 gap-2">
                    <Link href={`/movies/${id}/edit`}>
                        <Button
                            children={"Edit"}
                            variant="secondary"
                        />
                    </Link>
                    <DeleteMovieButton id={movie.id}/>
                </div>
            </div>
        </main>
    )
}