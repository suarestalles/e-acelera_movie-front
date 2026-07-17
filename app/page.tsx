"use client";

import { NavBar } from "@/components/layout/Navbar";
import { MovieGrid } from "@/components/movie/MovieGrid";
import { Input } from "@/components/ui/Input";
import { envs } from "@/config/env";
import { useMovies } from "@/hooks/useMovies";

export default function Home() {
  const {movies, search, setSearch, loading, error} = useMovies()

  console.log(`ENVS>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>>> ${envs.apiUrl}`)

  if(loading) {
    return <h1>Loading...</h1>
  }

  if(error) {
    return <h1>{error}</h1>
  }

  return (
    <div className="bg-[url('https://cdn.pixabay.com/photo/2019/11/07/20/48/cinema-4609877_1280.jpg')] bg-cover bg-center bg-no-repeat bg-black/80 bg-blend-multiply w-full h-screen">
      <NavBar/>
      <main className="px-8 py-4">
        <Input
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <h1 className="py-8">Movies found: {movies.length}</h1>
        <MovieGrid movies={movies} />
      </main>
    </div>
  )
}
