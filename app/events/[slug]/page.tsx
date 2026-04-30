import {Suspense} from "react";
import EventDetails from "@/components/EventDetails";

const EventDetailsPage = async ({ params }: { params: Promise<{ slug: string }>}) => {
    const slug = params.then((p) => p.slug);

    return (
        <main>
            <Suspense fallback={<div>Loading...</div>}>
                <EventDetails params={slug} />
            </Suspense>
        </main>
    )
}
<<<<<<< HEAD
export default EventDetailsPage
=======
export default EventDetailsPage
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
