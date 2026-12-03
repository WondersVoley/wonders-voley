
import { useRef, useState } from "react";

export default function TeamCard({ team }) {
  // Cara que está mostrándose.
  const [face, setFace] = useState("front");

  // Control visual de la animación.
  const [collapsed, setCollapsed] = useState(false);

  const currentFaceRef = useRef("front");
  const targetFaceRef = useRef("front");
  const phaseRef = useRef("idle");
  const focusFaceRef = useRef(null);

  const frontButtonRef = useRef(null);
  const returnButtonRef = useRef(null);

  // ENLACE A GOOGLE MAPS

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent(
      `${team.venue.name}, ${team.venue.address}`
    );

  // ==========================================
  // CAMBIO DE CARA
  // ==========================================

  function showFace(nextFace, focusAfter = false) {
    targetFaceRef.current = nextFace;

    focusFaceRef.current = focusAfter
      ? nextFace
      : null;

    // Respetar usuarios con movimiento reducido.
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      phaseRef.current = "idle";
      currentFaceRef.current = nextFace;
      setFace(nextFace);
      setCollapsed(false);

      return;
    }

    // Si ya hay una animación, actualizamos
    // el destino sin empezar otra simultánea.
    if (phaseRef.current !== "idle") {
      return;
    }

    if (currentFaceRef.current === nextFace) {
      return;
    }

    // Primera mitad: estrechar tarjeta.
    phaseRef.current = "closing";
    setCollapsed(true);
  }

  // ==========================================
  // ANIMACIÓN EN DOS FASES
  // ==========================================

  function handleTransitionEnd(event) {
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    // La tarjeta se ha estrechado.
    // Ahora cambiamos el contenido.
    if (phaseRef.current === "closing") {
      const nextFace = targetFaceRef.current;

      currentFaceRef.current = nextFace;

      setFace(nextFace);

      // Segunda mitad: abrir la tarjeta.
      phaseRef.current = "opening";
      setCollapsed(false);

      return;
    }

    // La tarjeta ha terminado de abrirse.
    if (phaseRef.current === "opening") {
      phaseRef.current = "idle";

      // Si el cursor salió mientras giraba,
      // ejecutamos el cambio pendiente.
      if (
        targetFaceRef.current !==
        currentFaceRef.current
      ) {
        phaseRef.current = "closing";
        setCollapsed(true);
        return;
      }

      // Recuperar el foco al usar teclado.
      if (
        focusFaceRef.current ===
        currentFaceRef.current
      ) {
        if (currentFaceRef.current === "front") {
          frontButtonRef.current?.focus();
        } else {
          returnButtonRef.current?.focus();
        }

        focusFaceRef.current = null;
      }
    }
  }

  // ==========================================
  // ESCRITORIO: HOVER
  // ==========================================

  function handlePointerEnter(event) {
    if (
      event.pointerType === "mouse" ||
      event.pointerType === "pen"
    ) {
      showFace("back");
    }
  }

  function handlePointerLeave(event) {
    if (
      event.pointerType === "mouse" ||
      event.pointerType === "pen"
    ) {
      showFace("front");
    }
  }

  // ==========================================
  // MÓVIL: TOCAR LA FOTOGRAFÍA
  // ==========================================

  function handleFrontClick(event) {
    const keyboard = event.detail === 0;

    if (!keyboard) {
      event.currentTarget.blur();
    }

    showFace("back", keyboard);
  }

  // ==========================================
  // MÓVIL: TOCAR LA CARA TRASERA
  // ==========================================

  function handleBackClick(event) {
    // No interceptar enlaces ni botones.
    if (event.target.closest("a, button")) {
      return;
    }

    // Solo cerrar tocando el fondo en
    // dispositivos táctiles.
    const touchDevice = window.matchMedia(
      "(hover: none), (pointer: coarse)"
    ).matches;

    if (touchDevice) {
      showFace("front");
    }
  }

  // ==========================================
  // BOTÓN VOLVER
  // ==========================================

  function handleReturnClick(event) {
    const keyboard = event.detail === 0;

    showFace("front", keyboard);
  }

  // ==========================================
  // ACCESIBILIDAD
  // ==========================================

  function handleKeyDown(event) {
    if (event.key === "Escape" && face === "back") {
      event.preventDefault();
      showFace("front", true);
    }
  }

  return (
    <article
      className="team-card"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`team-card__surface ${
          collapsed ? "is-collapsed" : ""
        }`}
        onTransitionEnd={handleTransitionEnd}
      >

        {/* ==================================
            CARA FRONTAL - FOTOGRAFÍA
            ================================== */}

        {face === "front" ? (

          <button
            ref={frontButtonRef}
            type="button"
            className="team-card__front"
            onClick={handleFrontClick}
            aria-label={`Ver información de ${team.name}`}
          >
            <img
              src={team.image}
              alt=""
              className="team-card__image"
              loading="lazy"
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

        ) : (

          /* ==================================
             CARA TRASERA - INFORMACIÓN
             ================================== */

          <div
            className="team-card__back"
            onClick={handleBackClick}
          >

            {/* TÍTULO */}

            <h3 className="team-card__back-title">
              {team.name}
            </h3>

            {/* DATOS */}

            <div className="team-card__details">

              {/* INSTALACIÓN */}

              <div className="team-card__detail">

                <h4>Dónde entrenamos</h4>

                <strong>
                  {team.venue.name}
                </strong>

                <span className="team-card__address">
                  {team.venue.address}
                </span>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="team-card__maps"
                >
                  Ver en Google Maps

                  <svg
                    viewBox="0 0 24 24"
                    width="17"
                    height="17"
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

              {/* HORARIOS */}

              <div className="team-card__detail">

                <h4>Horarios</h4>

                <div className="team-card__schedule">

                  {team.schedule.map((slot) => (

                    <div
                      className="team-card__schedule-row"
                      key={`${slot.day}-${slot.time}`}
                    >
                      <strong>{slot.day}</strong>

                      <span>{slot.time}</span>
                    </div>

                  ))}

                </div>

              </div>

            </div>

            {/* VOLVER */}

            <button
              ref={returnButtonRef}
              type="button"
              className="team-card__return"
              onClick={handleReturnClick}
            >
              Volver a la fotografía
            </button>

          </div>

        )}

      </div>
    </article>
  );
}
