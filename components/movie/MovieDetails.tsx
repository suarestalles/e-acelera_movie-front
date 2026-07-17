"use client"

import { Movie } from "@/types/movie/Movie"

interface MovieDetailsProps {
    movie: Movie
}

export function MovieDetails({
    movie,
}: MovieDetailsProps) {
    return (
        // <div className="flex flex-col items-center">
            <section className="flex flex-col items-start w-1/2 ">
                <img
                    src={movie.imageUrl.length > 0 ? movie.imageUrl : "https://wallpapersok.com/images/high/trippy-dark-aesthetic-error-art-cs2ovktlb18lur0z.jpg"}
                    alt="Movie image"
                    width={250}
                    className="rounded rounded-lg"
                />
                <h1 className="text-4xl font-bold">
                    {movie.title}
                </h1>

                <p className="m-2 text-zinc-400 text-lg">
                    Synopsis: {movie.synopsis}
                </p>

                <p className="mx-2 text-zinc-400">
                    Genre: {movie.genre}
                </p>

                <p className="mx-2 text-zinc-400">
                    Director: {movie.director}
                </p>

                <p className="mx-2 text-zinc-400">
                    Release Year: {movie.releaseYear}
                </p>

                <p className="mx-2 text-zinc-400">
                    Duration: {movie.duration} minutos
                </p>

                <span className="mx-2 text-yellow-400">{movie.rating} ⭐</span>

            </section>
        // </div>
    )
}