
import { useEffect, useRef, useState } from "react";

export default function TeamCard({ team }) {
  const [isFlipped, setIsFlipped] = useState(false);

  const frontRef = useRef(null);
  const mapsRef = useRef(null);
  const keyboardOpenRef = useRef(false);
  const keyboardCloseRef = useRef(false);

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(team.venue.address);

  // ESCRITORIO: GIRO CON HOVER

  function handlePointerEnter(event) {
    if (
      event.pointerType === "mouse" ||
      event.pointerType === "pen"
    ) {
      setIsFlipped(true);
    }
  }

  function handlePointerLeave(event) {
    if (
      event.pointerType === "mouse" ||
      event.pointerType === "pen"
    ) {
      setIsFlipped(false);
    }
  }

  // MÓVIL: ABRIR AL TOCAR

  function openCard(event) {
    keyboardOpenRef.current = event.detail === 0;
    setIsFlipped(true);

    if (event.detail !== 0) {
      frontRef.current?.blur();
    }
  }

  // MÓVIL: VOLVER TOCANDO EL REVERSO

  function handleBackTouch(event) {
    if (event.pointerType !== "touch") return;

    // No interferir con Maps ni con el botón.
    if (event.target.closest("a, button")) return;

    setIsFlipped(false);
  }

  function closeCard(event) {
    keyboardCloseRef.current = event.detail === 0;
    setIsFlipped(false);
  }

  // ACCESIBILIDAD: TECLADO

  useEffect(() => {
    if (isFlipped && keyboardOpenRef.current) {
      mapsRef.current?.focus();
      keyboardOpenRef.current = false;
    }

    if (!isFlipped && keyboardCloseRef.current) {
      frontRef.current?.focus();
      keyboardCloseRef.current = false;
    }
  }, [isFlipped]);

  function handleKeyDown(event) {
    if (event.key === "Escape" && isFlipped) {
      keyboardCloseRef.current = true;
      setIsFlipped(false);
    }
  }

  return (
    <article
      className={`team-card ${isFlipped ? "is-flipped" : ""}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <div className="team-card__inner">

        {/* CARA FRONTAL */}

        <button
          ref={frontRef}
          type="button"
          className="team-card__face team-card__face--front"
          onClick={openCard}
          aria-label={`Ver información de ${team.name}`}
          aria-hidden={isFlipped}
          tabIndex={isFlipped ? -1 : 0}
        >
          <img
            src={team.image}
            alt=""
            loading="lazy"
            className="team-card__image"
          />

          <span className="team-card__front-content">
            <span className="team-card__name">
              {team.name}
            </span>

            <span className="team-card__action">
              Ver información
            </span>
          </span>
        </button>

        {/* CARA TRASERA */}

        <div
          className="team-card__face team-card__face--back"
          aria-hidden={!isFlipped}
          onPointerUp={handleBackTouch}
        >
          <h3 className="team-card__back-title">
            {team.name}
          </h3>

          <div className="team-card__details">

            <div className="team-card__detail">
              <h4>Dónde entrenamos</h4>

              <strong>{team.venue.name}</strong>

              <span className="team-card__address">
                {team.venue.address}
              </span>

              <a
                ref={mapsRef}
                href={mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="team-card__maps"
                tabIndex={isFlipped ? 0 : -1}
              >
                Ver en Google Maps

                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>

            <div className="team-card__divider" />

            <div className="team-card__detail">
              <h4>Horarios</h4>

              <div className="team-card__schedule">
                {team.schedule.map((slot) => (
                  <div
                    className="team-card__schedule-row"
                    key={slot.day}
                  >
                    <strong>{slot.day}</strong>
                    <span>{slot.time}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <button
            type="button"
            className="team-card__return"
            onClick={closeCard}
            tabIndex={isFlipped ? 0 : -1}
          >
            Volver a la fotografía
          </button>

        </div>

      </div>
    </article>
  );
}
