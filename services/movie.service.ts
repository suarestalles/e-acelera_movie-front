import { envs } from "@/config/env";
import { CreateMovieDTO } from "@/dtos/movie/CreateMovieDTO";
import { UpdateMovieDTO } from "@/dtos/movie/UpdateMovieDTO";
import { api } from "@/lib/api";
import { Movie } from "@/types/movie/Movie";

const movieUrl = "/movies"

export const movieService = {
    async findAll(): Promise<Movie[]> {
        console.log(`ENVS>>>>>>_${envs.apiUrl}`)
        const { data } = await api.get(movieUrl)
        return data
    },

    async findById(id: string): Promise<Movie | null> {
        const { data } = await api.get(`${movieUrl}/${id}`)
        return data
    },
    
    async create(dto: CreateMovieDTO): Promise<Movie> {
        const { data } = await api.post(movieUrl, dto)
        return data
    },
    
    async update(id: string, dto: UpdateMovieDTO): Promise<Movie> {
        const { data } = await api.put(`${movieUrl}/${id}`, dto)
        return data
    },
    
    async delete(id: string): Promise<void> {
        await api.delete(`${movieUrl}/${id}`)
    },
}