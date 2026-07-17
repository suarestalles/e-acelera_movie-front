"use client"

import { movieService } from "@/services/movie.service"
import { Movie } from "@/types/movie/Movie"
import { useEffect, useMemo, useState } from "react"

export function useMovies() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [search, setSearch] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    async function loadMovies() {
        try {
            setLoading(true)
            const data = await movieService.findAll()
            setMovies(data)
        } catch (err) {
            console.error(err)
            setError("Error to load movies")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadMovies()
    }, [])
    
    const filteredMovies = useMemo(() => {
        return movies.filter(movie => movie.title.toLowerCase().includes(search.toLowerCase()))
    }, [movies, search])

    return {
        movies: filteredMovies,
        search,
        setSearch,
        loading,
        error,
        reload: loadMovies
    }
}