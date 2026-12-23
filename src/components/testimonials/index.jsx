import { useState } from "react";
import SlickModule from "react-slick";
import ReactModal from "react-modal";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons/faClose";
import "./index.scss";

const Slider = SlickModule.default ?? SlickModule;

ReactModal.setAppElement("#root");

const testimonials = [
  {
    name: "All Saints",
    location: "Snodland",
    text: "🎶  On Friday night a large audience were treated to a wonderful evening of live music with the Peninsula Big Band who played a wide range of music ranging from the swing era, modern classics, Christmas medleys and carols. 💃  A lively mix of toe tapping music which made you want to get up and dance in the aisles! 🎷  The Bands mix of talented musicians ranging from those playing the saxophone, drums, bass, trumpet and other instruments, were fantastic to hear and made even better by the acoustics in the church. Thank you to the Peninsula Big Band for a wonderful evening of music! 👏🏼",
    date: "December 2026",
  },
  {
    name: "Hoo St Werburgh",
    location: "Hoo, Kent",
    text: "A lovely concert by the Peninsula Big Band last night despite the storm! Thank you to everyone who came.",
    date: "October 2026",
  },
];

function TestimonialCard({ testimonial, onReadMore }) {
  const isLong = testimonial.text.length > 280;

  return (
    <article className="testimonial-card">
      <span className="testimonial-card__quote-mark" aria-hidden="true">
        “
      </span>

      <div className="testimonial-card__content">
        <p className="testimonial-card__text">
          {isLong
            ? `${testimonial.text.slice(0, 180).trimEnd()}…`
            : testimonial.text}
        </p>

        {isLong && (
          <button
            type="button"
            className="testimonial-card__read-more"
            onClick={onReadMore}
          >
            Read more <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      <div className="testimonial-card__author">
        <span className="testimonial-card__author-accent" />
        <div>
          <h3>
            {testimonial.name} – {testimonial.location}
          </h3>
          <p>{testimonial.date}</p>
        </div>
      </div>
    </article>
  );
}

export default function Testimonials() {
  const [activeTestimonial, setActiveTestimonial] = useState(null);

  const sliderSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 700,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    adaptiveHeight: false,
    prevArrow: (
      <button
        type="button"
        className="testimonial-arrow testimonial-arrow--prev"
        aria-label="Previous testimonials"
      >
        ←
      </button>
    ),
    nextArrow: (
      <button
        type="button"
        className="testimonial-arrow testimonial-arrow--next"
        aria-label="Next testimonials"
      >
        →
      </button>
    ),
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          arrows: true,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          arrows: false,
        },
      },
    ],
  };

  return (
    <>
      <section className="testimonials" aria-labelledby="testimonials-heading">
        <div className="testimonials__inner">
          <div className="heading">
            <div className="h2-title">
              <span className="divider" />

              <h2>Customer Testimonials</h2>

              <span className="divider" />
            </div>
          </div>

          <div className="testimonials__carousel">
            <Slider {...sliderSettings}>
              {testimonials.map((testimonial) => (
                <div key={testimonial.name}>
                  <TestimonialCard
                    testimonial={testimonial}
                    onReadMore={() => setActiveTestimonial(testimonial)}
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      <ReactModal
        isOpen={Boolean(activeTestimonial)}
        onRequestClose={() => setActiveTestimonial(null)}
        contentLabel={
          activeTestimonial
            ? `Testimonial from ${activeTestimonial.name}`
            : "Musician testimonial"
        }
        className="testimonial-modal"
        overlayClassName="testimonial-modal-overlay"
      >
        {activeTestimonial && (
          <>
            <button
              type="button"
              className="testimonial-modal__close"
              onClick={() => setActiveTestimonial(null)}
              aria-label="Close testimonial"
            >
              <FontAwesomeIcon icon={faClose} />
            </button>

            <div className="testimonial-modal__decoration" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <p className="testimonial-modal__eyebrow">A Kaleidoscope story</p>

            <span className="testimonial-modal__quote-mark" aria-hidden="true">
              “
            </span>

            <h2>
              {activeTestimonial.name}
              <span> – {activeTestimonial.location}</span>
            </h2>

            <p className="testimonial-modal__text">{activeTestimonial.text}</p>

            <div className="testimonial-modal__signature">
              <span />
              <p>{activeTestimonial.date}</p>
            </div>
          </>
        )}
      </ReactModal>
    </>
  );
}
