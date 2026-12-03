
import {
  GraduationCap,
  ShieldCheck,
  UsersRound,
  TrendingUp,
} from "lucide-react";

import InteriorHero from "../components/InteriorHero";
import "./Club.css";

const values = [
  {
    title: "Formación",
    description:
      "Aprender y desarrollarse a través del voleibol.",
    Icon: GraduationCap,
  },
  {
    title: "Respeto",
    description:
      "Cuidar a las personas dentro y fuera de la pista.",
    Icon: ShieldCheck,
  },
  {
    title: "Compañerismo",
    description:
      "Crecer juntos, apoyándonos como equipo.",
    Icon: UsersRound,
  },
  {
    title: "Superación",
    description:
      "Esforzarse, mejorar y afrontar nuevos retos.",
    Icon: TrendingUp,
  },
];

export default function Club() {
  return (
    <main className="club-page">

      {/* HERO REUTILIZABLE */}

      <InteriorHero
        eyebrow="CONOCE WONDERS"
        title="Mucho más que un club"
        description="Desde 2024 creando oportunidades para disfrutar, aprender y crecer a través del voleibol en Madrid."
        image="/images/imagen-16.webp"
      />

      {/* NUESTRA HISTORIA */}

      <section
        className="club-story"
        aria-labelledby="club-story-title"
      >
        <div className="club-section__container club-story__grid">

          <div className="club-section__image">
            <img
              src="/images/imagen-17.webp"
              alt="Fotografía del club Wonders Voley"
              loading="lazy"
            />
          </div>

          <div className="club-section__content">

            <span className="club-section__eyebrow">
              NUESTRA HISTORIA
            </span>

            <h2 id="club-story-title">
              Un sueño que comenzó en 2024
            </h2>

            <p>
              Wonders Voley nació en 2024 gracias a
              la iniciativa de Kennya Valencia y
              Dominicio, actual director deportivo
              del club.
            </p>

            <p>
              El proyecto surgió con una ilusión:
              ofrecer a sus hijas la oportunidad de
              participar en AMB Espinho, un torneo
              internacional de voleibol celebrado
              en Portugal.
            </p>

            <p>
              Con el tiempo, otras familias comenzaron
              a interesarse por la iniciativa. Así
              nació la idea de formar equipos municipales
              para que más jóvenes pudieran iniciarse
              en el voleibol, aprender y disfrutar
              de este deporte.
            </p>

          </div>

        </div>
      </section>

      {/* ESPINHO 2026 */}

      <section
        className="club-espinho"
        aria-labelledby="club-espinho-title"
      >
        <div className="club-section__container club-espinho__grid">

          <div className="club-section__content">

            <span className="club-section__eyebrow">
              ESPINHO 2026
            </span>

            <h2 id="club-espinho-title">
              Un sueño convertido en realidad
            </h2>

            <p>
              En la edición de 2026 del torneo
              internacional de Espinho, Wonders
              consiguió proclamarse campeón
              en categoría juvenil femenina.
            </p>

            <p>
              El equipo reunió a jugadoras que
              competían en Primera División en
              otros clubes, como Leganés y Torrejón,
              y que encontraron en Wonders
              la oportunidad de participar
              en esta experiencia internacional.
            </p>

            <p>
              Un logro que representa el espíritu
              con el que nació el club: crear
              oportunidades y compartir la pasión
              por el voleibol.
            </p>

          </div>

          <div className="club-section__image">
            <img
              src="/images/imagen-18.webp"
              alt="Wonders Voley en el torneo de Espinho"
              loading="lazy"
            />
          </div>

        </div>
      </section>

      {/* VALORES */}

      <section
        className="club-values"
        aria-labelledby="club-values-title"
      >
        <div className="club-section__container">

          <div className="club-values__heading">

            <span className="club-section__eyebrow">
              NUESTRA IDENTIDAD
            </span>

            <h2 id="club-values-title">
              Nuestros valores
            </h2>

            <p>
              Creemos en el voleibol como una herramienta
              para formar deportistas y personas.
            </p>

          </div>

          <div className="club-values__grid">

            {values.map(({ title, description, Icon }) => (
              <div
                className="club-value"
                key={title}
              >
                <Icon
                  size={36}
                  strokeWidth={1.6}
                  aria-hidden="true"
                />

                <h3>{title}</h3>

                <p>{description}</p>
              </div>
            ))}

          </div>

        </div>
      </section>

    </main>
  );
}
