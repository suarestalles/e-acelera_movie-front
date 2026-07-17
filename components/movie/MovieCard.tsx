import { Movie } from "@/types/movie/Movie";
import Link from "next/link";

interface MovieCardProps {
    movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
    return (
        <Link href={`/movies/${movie.id}`}>
            <div className="flex flex-col gap-2 rounded-xl border border-zinc-800 bg-zinc-900 p-5 shadow-lg transition hover:-translate-y-1 hover:border-yellow-500">
                <img
                    src={movie.imageUrl.length > 0 ? movie.imageUrl : "https://wallpapersok.com/images/high/trippy-dark-aesthetic-error-art-cs2ovktlb18lur0z.jpg"}
                    alt="Movie image"
                    className="rounded rounded-lg w-80 h-100"
                />
                <h2 className="text-3xl font-bold text-white">
                    Title: {movie.title}
                </h2>
                <p className="text-zinc-400"> Genre: {movie.genre} </p>
                <p className="text-zinc-400">Release Year: {movie.releaseYear} </p>
                <div className="mt-4 flex items-center justify-between">
                    <span className="text-yellow-400">{movie.rating} ⭐</span>
                </div>
            </div>
        </Link>
    )
}