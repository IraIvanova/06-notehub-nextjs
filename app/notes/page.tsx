import {dehydrate, HydrationBoundary, QueryClient,} from "@tanstack/react-query";
import NotesClient from "@/app/notes/Notes.client";
import {fetchNotes, PER_PAGE} from "@/lib/noteService";

export default async function Notes() {
    const queryClient = new QueryClient();

    await queryClient.prefetchQuery({
        queryKey: ["notes", 1, ""],
        queryFn: () => fetchNotes({page: 1, search: "", perPage: PER_PAGE}),
    });

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <NotesClient/>
        </HydrationBoundary>
    );
}
