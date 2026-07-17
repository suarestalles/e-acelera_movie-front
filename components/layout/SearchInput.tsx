"use client"

import { useMovies } from "@/hooks/useMovies"
import { Movie } from "@/types/movie/Movie"
import { useState } from "react"

export function SearchInput() {
    const [search, setSearch] = useState<string>("")
    const { movies } = useMovies()
    const [filteredMovies, setFilteredMovies] = useState<Movie[]>([])
}