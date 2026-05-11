import { Calendar, Clock, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type EventProps = {
  title?: string;
  image: string;
  location: string;
  date: string;
  time: string;
};
const EventCard = ({ title, image, location, date, time }: EventProps) => {
  return (
    <Link href={`/events/${title}`} id="event-card">
      <Image src={image} alt="Event image " width={410} height={200} />
      <p className="flex gap-2"><MapPin size={18}></MapPin>{location}</p>
      <p className="title">{title}</p>
      <p className="datetime">
        <span className="flex gap-1">
          <Calendar size={18}></Calendar>
          {date}
        </span>

        <span className="flex gap-1"> <Clock size={18}></Clock>{time}</span>
      </p>
    </Link>
  );
};

export default EventCard;
