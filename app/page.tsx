import Button from "@/components/Button";
import EventCard from "@/components/EventCard";
import { events } from "@/seed/event";

const page = () => {
  return (
    <section>
      <h1 className="text-center">
        Joins us so that you wont miss the <br /> next big event{" "}
      </h1>
      <p className="text-center mt-5">
        Hackathons, Meetups, and Conferneces, All in one palce{" "}
      </p>
      <Button></Button>
      <div className="mt-5">
        <h3 className="mb-10">Featured Events</h3>
        <ul className="events">
          {events.map((event) => (
            <li key={event.title} className="list-none">
              <EventCard
                key={event.title}
                title={event.title}
                image={event.image}
                location={event.location}
                date={event.date}
                time={event.time}
              ></EventCard>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default page;
