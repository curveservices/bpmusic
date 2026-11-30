
import christmasFayre from "./assets/images/christmas-fayre.jpg";
import e2 from "./assets/images/mainly-sax.webp";
import e3 from "./assets/images/pbb-xmas.webp";
import e4 from "./assets/images/e4.jpg";

export const events = [
  {
    id: 1,
    eventDate: "2026-12-04",
    eyebrow: "Christmas Concert",
    title: "Wouldham Christmas",
    location: "All Saints Church, Wouldham",
    ticket: "Tickets on Entry",
    p: "An evening of Christmas favourites and festive cheer to get you in the mood for the big day",
    image: e3,
    day: "Friday",
    date: "04",
    month: "December",
    year: 2026,
    time: "7:00pm",
  },
  {
    id: 2,
    eventDate: "2026-12-11",
    eyebrow: "Christmas Concert",
    title: "Christmas at All Saints",
    location: "All Saints Church",
    ticket: "£10.00",
    p: "An evening of Christmas favourites and festive cheer to get you in the mood for the big day. All Saints Church by Snodland Station. Parking in Smurfit Westrock car park.",
    image: christmasFayre,
    day: "Friday",
    date: "11",
    month: "December",
    year: 2026,
    time: "7:00pm",
  },
  {
    id: 3,
    eventDate: "2026-12-12",
    eyebrow: "Mainly Sax",
    title: "It's a Wonderful Life",
    location: "Showcase Cinema Bluewater",
    ticket: "Free Entry",
    p: "Join Mainly Sax for the 80th anniversary of the 1947 classic film It's a Wonderful Life at Showcase Cinema Bluewater",
    image: e4,
    day: "Saturday",
    date: "12",
    month: "December",
    year: 2026,
    time: "6:00pm",
  },
  {
    id: 4,
    eventDate: "2026-12-19",
    eyebrow: "Christmas Fayre",
    title: "Castle Hill Amphitheatre",
    location: "Village Green, Ebbsfleet Valley, Swanscombe",
    ticket: "Free Entry",
    p: "Join Mainly Sax for the Ebbsfleet Christmas Fayre, to get you in the mood for the big day",
    image: e3,
    day: "Saturday",
    date: "19",
    month: "December",
    year: 2026,
    time: "10:15am",
  },
];

// Return upcoming events, automatically excluding past dates
export const getUpcomingEvents = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return events
    .filter((event) => {
      const eventDate = new Date(`${event.eventDate}T00:00:00`);
      return eventDate >= today;
    })
    .sort(
      (a, b) =>
        new Date(`${a.eventDate}T00:00:00`) -
        new Date(`${b.eventDate}T00:00:00`),
    );
};

