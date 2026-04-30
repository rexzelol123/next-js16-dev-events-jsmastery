<<<<<<< HEAD
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import {IEvent} from "@/database";
import {cacheLife} from "next/cache";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const Page = async () => {
=======
import React from 'react'
import ExploreBtn from "@/components/ExploreBtn";
import EventCard from "@/components/EventCard";
import events from "@/lib/constants"
import {IEvent} from "@/database";
import {cacheLife} from "next/cache";

/*const events = [
    {
        image: '/images/event1.png',
        title: 'Event 1',
        slug: 'event-1',
        location: 'Location 1',
        date: 'Date-1',
        time: 'Time-1'
    },
]*/
const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL;

const Page = async () => {

>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
    'use cache';
    cacheLife('hours')
    const response = await fetch(`${BASE_URL}/api/events`);
    const { events } = await response.json();

    return (
        <section>
<<<<<<< HEAD
            <h1 className="text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place</p>
=======
            <h1 className= "text-center">The Hub for Every Dev <br /> Event You Can't Miss</h1>
            <p className="text-center mt-5">Hackathons, Meetups, and Conferences, All in One Place </p>
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f

            <ExploreBtn />

            <div className="mt-20 space-y-7">
                <h3>Featured Events</h3>

                <ul className="events">
                    {events && events.length > 0 && events.map((event: IEvent) => (
                        <li key={event.title} className="list-none">
                            <EventCard {...event} />
                        </li>
                    ))}
                </ul>
            </div>
<<<<<<< HEAD
        </section>
    )
}

export default Page;
=======

        </section>



    )
}
export default Page
>>>>>>> 3763c1e46b35262f9c743b9fb5ba9b09c1ff261f
