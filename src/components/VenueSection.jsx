
import {
  BusFront,
  TrainFront,
  CarFront,
  MapPin,
  Navigation,
} from "lucide-react";

import VenueMap from "./VenueMap";

const icons = {
  bus: BusFront,
  train: TrainFront,
  car: CarFront,
};

export default function VenueSection({
  venue,
  reverse = false,
}) {
  const directionsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(venue.address);

  return (
    <section
      className={`venue-section ${
        reverse ? "venue-section--reverse" : ""
      }`}
      aria-labelledby={`${venue.id}-title`}
    >
      <div className="venue-section__container">

        {/* MAPA */}

        <div className="venue-section__map">
          <VenueMap venue={venue} />
        </div>

        {/* INFORMACIÓN */}

        <div className="venue-section__info">

          <span className="venue-section__eyebrow">
            {venue.area}
          </span>

          <h2 id={`${venue.id}-title`}>
            {venue.name}
          </h2>

          <p className="venue-section__description">
            {venue.description}
          </p>

          <p className="venue-section__address">
            <MapPin size={19} aria-hidden="true" />
            <span>{venue.address}</span>
          </p>

          {/* CÓMO LLEGAR */}

          <div className="venue-section__transport">

            {venue.transport.map((item) => {
              const Icon = icons[item.type];

              return (
                <div
                  className="venue-transport"
                  key={item.type}
                >
                  <Icon
                    size={29}
                    strokeWidth={1.6}
                    aria-hidden="true"
                  />

                  <h3>{item.title}</h3>
                  <strong>{item.main}</strong>
                  <span>{item.detail}</span>
                </div>
              );
            })}

          </div>

          {/* BOTÓN DE RUTA */}

          <a
            href={directionsUrl}
            className="venue-section__directions"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Navigation size={19} aria-hidden="true" />
            Cómo llegar
          </a>

        </div>

      </div>
    </section>
  );
}
