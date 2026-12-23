import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHeart,
  faMusic,
  faBuildingColumns,
  faStar,
  faHeartMusicCameraBolt,
} from "@fortawesome/free-solid-svg-icons";
import { Link } from "react-router-dom";

import "./index.scss";

const AboutCards = ({ items, mainTitle, link }) => {
  const defaultItems = [
    {
      icon: faHeartMusicCameraBolt,
      title: "FESTIVALS",
      description: "Historic events, vintage weekends and local festivals.",
    },
    {
      icon: faHeart,
      title: "CHARITY EVENTS",
      description: "Helping raise money with memoroble live performances.",
    },
    {
      icon: faMusic,
      title: "CONCERTS",
      description:
        "Traditional swing concerts and modern classics for music lovers ",
    },
    {
      icon: faBuildingColumns,
      title: "COMMUNITY EVENTS",
      description: "Supporting local organisations and celebrations",
    },
    {
      icon: faStar,
      title: "SEASONAL EVENTS",
      description: "Christmas concerts and special performances.",
    },
  ];

  const data = items || defaultItems;

  return (
    <div className="about-container">
      <div className="heading">
        <div className="h2-title">
          <span className="divider" />

          <h2>{mainTitle}</h2>

          <span className="divider" />
        </div>
      </div>
      <div className="about-card-container">
        {data.map((card, i) => (
          <div className="card" key={i}>
            <div className="img-outer">
              {card.icon && (
                <FontAwesomeIcon
                  icon={card.icon}
                  alt={card.title}
                  className="card-icon"
                />
              )}
            </div>
            <div className="title">{card.title}</div>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
      <div className="about-footer">
        <Link
          to="/contact-us/?band=peninsula-big-band#booking-form"
          className="about-link"
        >
          <span>Book the Band</span>
          <span className="about-arrow">→</span>
        </Link>
      </div>
    </div>
  );
};

export default AboutCards;
