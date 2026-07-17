"use client"

import { Button } from "@/components/ui/Button"
import { movieService } from "@/services/movie.service"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

interface Props {
    id: string
}

export function DeleteMovieButton({
    id
}: Props) {
    const router = useRouter()
    async function handleDelete() {
        const confirmed = window.confirm("Are you really confirming that you want to delete this movie?")
        if(!confirmed) return
        toast.promise(
            movieService.delete(id),
            {
                loading: "Deleting movie...",
                success: "Movie successfullt deleted!",
                error: "Error to delete movie."
            }
        )
        router.push("/")
    }
    return (
        <Button
            variant="danger"
            onClick={handleDelete}
        >
            Delete
        </Button>
    )
}