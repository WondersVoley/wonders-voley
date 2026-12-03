
import InteriorHero from "../components/InteriorHero";
import VenueSection from "../components/VenueSection";
import "./Centros.css";

const venues = [
  {
    id: "orcasur",
    name: "CDM Orcasur",
    area: "MADRID · USERA",
    address: "Calle Moreja, 11, 28041 Madrid, España",

    description:
      "Situado en el barrio de Orcasur, dentro del distrito de Usera, este centro deportivo municipal es uno de los espacios donde Wonders desarrolla su actividad. Una instalación en el sur de Madrid donde nuestras jugadoras pueden aprender, entrenar y disfrutar del voleibol.",

    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=CDM%20Orcasur%2C%20Calle%20Moreja%2C%2011%2C%2028041%20Madrid%2C%20Espa%C3%B1a",

    transport: [
      {
        type: "bus",
        title: "Autobús",
        main: "EMT 78 y 116",
        detail: "Líneas del entorno",
      },
      {
        type: "train",
        title: "Metro / Cercanías",
        main: "L3 · C5",
        detail: "San Fermín–Orcasur y Orcasitas",
      },
      {
        type: "car",
        title: "En coche",
        main: "Madrid Sur",
        detail: "Consultar ruta y aparcamiento",
      },
    ],
  },

  {
    id: "moraleja",
    name: "Pabellón Deportivo Municipal",
    area: "MORALEJA DE ENMEDIO · MADRID SUR",

    address:
      "Calle Mirasierra, 61, 28950 Moraleja de Enmedio, Madrid, España",

    description:
      "En Moraleja de Enmedio contamos con otra instalación municipal destinada al entrenamiento y la formación deportiva. Un espacio donde nuestras jugadoras pueden seguir desarrollándose y compartiendo su pasión por el voleibol.",

    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Pabell%C3%B3n%20Deportivo%20Municipal%2C%20Calle%20Mirasierra%2C%2061%2C%2028950%20Moraleja%20de%20Enmedio%2C%20Madrid%2C%20Espa%C3%B1a",

    transport: [
      {
        type: "bus",
        title: "Autobús",
        main: "496 · 497 · 498",
        detail: "Líneas interurbanas del municipio",
      },
      {
        type: "train",
        title: "Metro / Cercanías",
        main: "Sin estación directa",
        detail: "Combinar con autobús",
      },
      {
        type: "car",
        title: "En coche",
        main: "M-407 / M-50",
        detail: "Consultar ruta y aparcamiento",
      },
    ],
  },
];

export default function Centros() {
  return (
    <main className="centros-page">

      <InteriorHero
        eyebrow="WONDERS VOLEY MADRID"
        title="Nuestros centros"
        description="Descubre dónde entrenamos. Dos instalaciones para aprender, compartir y disfrutar del voleibol en Madrid."
        image="/images/imagen-19.webp"
      />

      {venues.map((venue, index) => (
        <VenueSection
          key={venue.id}
          venue={venue}
          reverse={index % 2 === 1}
        />
      ))}

    </main>
  );
}
