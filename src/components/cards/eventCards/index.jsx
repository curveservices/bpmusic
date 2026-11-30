import { getUpcomingEvents } from "../../../eventsData";
import Button from "../../button";
import { Link } from "react-router-dom";
import "./index.scss";

const EventCards = () => {
  const upcomingEvents = getUpcomingEvents().slice(0, 3);

  return (
    <section className="events" id="events">
      <div className="events__container">
        <div className="heading">
          <div className="h2-title">
            <span className="divider" />
            <h2>Upcoming Events</h2>
            <span className="divider" />
          </div>

          <p>
            Experience the Peninsula Big Band live at festivals, concerts and
            community events across Kent and the South East.
          </p>
        </div>

        {/* Event cards */}
        <div className="events__card-grid">
          {upcomingEvents.length > 0 ? (
            upcomingEvents.map((event) => (
              <article
                key={event.id}
                className={`event-card ${
                  event.featured ? "event-card--featured" : ""
                }`}
              >
                {/* Decorative background */}
                <div className="event-card__pattern" />

                {/* Date */}
                <div className="event-card__date">
                  <span className="event-card__month">{event.day}</span>
                  <span className="event-card__day">{event.date}</span>
                  <span className="event-card__month">{event.month}</span>
                </div>

                {/* Decorative divider */}
                <div className="event-card__divider">
                  <span />
                  <i>◇</i>
                  <span />
                </div>

                {/* Event information */}
                <div className="event-card__content">
                  <span className="event-card__label">{event.eyebrow}</span>
                  <h3>{event.title}</h3>
                  <p className="event-card__venue">{event.location}</p>
                </div>

                {/* CTA */}
                <Link to={`/events#${event.id}`} className="event-card__link">
                  <span>View Event</span>
                  <span className="event-card__arrow">→</span>
                </Link>
              </article>
            ))
          ) : (
            <p className="events__empty">
              No upcoming events at the moment. Please check back soon!
            </p>
          )}
        </div>

        {/* All events */}
        <div className="events__footer">
          <Button text="View all Events" link="/events" />
        </div>
      </div>
    </section>
  );
};

export default EventCards;
