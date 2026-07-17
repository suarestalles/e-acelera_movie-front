"use client"

import { MovieFormData, movieSchema } from "@/schemas/movie.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";
import { TextArea } from "../ui/TextArea";

interface MovieFormProps {
    initialData?: MovieFormData,
    title: string,
    onSubmit: (data: MovieFormData) => Promise<void>
}

export function MovieForm({
    initialData,
    title,
    onSubmit
}: MovieFormProps) {
    const {
        register,
        handleSubmit,
        formState: {
            errors
        }
    } = useForm<MovieFormData>({
        resolver: zodResolver(movieSchema),
        defaultValues: initialData
    })

    return (
        <form
            className="mx-auto max-w-3xl rounded-xl border border-zinc-800 bg-zinc-900 p-8 shadow-xl"
            onSubmit={handleSubmit(onSubmit, (errors) => {
                console.error(errors)
            })}
        >
            <div className="flex flex-col gap-6 mb-8">
                <h1 className="text-3xl font-bold text-white text-center">{title}</h1>
                <Input
                    label="Title"
                    error={errors.title}
                    {...register("title")}
                />
                <TextArea
                    label="Synopsis"
                    error={errors.synopsis}
                    {...register("synopsis")}
                    />
                <div className="grid gap-6 md:grid-cols-2">
                    <Input
                        label="Genre"
                        error={errors.genre}
                        {...register("genre")}
                        />
                    <Input
                        label="Director"
                        error={errors.director}
                        {...register("director")}
                        />
                    <Input
                        type="number"
                        label="Release Year"
                        error={errors.releaseYear}
                        {...register("releaseYear", { valueAsNumber: true })}
                        />
                    <Input
                        type="number"
                        label="Duration(min)"
                        error={errors.duration}
                        {...register("duration", { valueAsNumber: true })}
                        />
                    <Input
                        type="number"
                        label="Rating"
                        error={errors.rating}
                        min={0}
                        max={10}
                        step={0.1}
                        {...register("rating", { valueAsNumber: true })}
                    />
                </div>
                <Input
                    label="Image URL"
                    error={errors.imageUrl}
                    {...register("imageUrl")}
                />
                <Button
                    children={"Save"}
                    variant="secondary"
                />
            </div>
        </form>
    )
}