import { Movie } from "@/types/movie/Movie";
import { MovieCard } from "./MovieCard";

interface MovieGridProps {
    movies: Movie[]
}

export function MovieGrid({ movies }: MovieGridProps) {
    return (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
            {movies.map(movie => (
                <MovieCard
                    key={movie.id}
                    movie={movie}
                />
            ))}
        </div>
    )
}