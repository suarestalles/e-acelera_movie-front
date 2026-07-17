import z from "zod";

export const movieSchema = z.object({
    title: z.string().min(2, "Title must have at least 2 characters."),
    synopsis: z.string().min(10, "Synopsis must have at least 10 characters."),
    genre: z.string().min(2, "Genre is required."),
    director: z.string().min(2, "Director is required."),
    releaseYear: z.number().min(1900, "Invalid year."),
    duration: z.number().positive("Duration must be greater than 0"),
    rating: z.number().min(0).max(10),
    imageUrl: z.url().min(5, "The image URL is required and must be longer than 5 characters.")
})

export type MovieFormData = z.infer<typeof movieSchema>