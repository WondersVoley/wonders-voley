
import { useEffect, useRef, useState } from "react";
import { MapPinned, ExternalLink } from "lucide-react";

import {
  setOptions,
  importLibrary,
} from "@googlemaps/js-api-loader";

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

const MAP_ID =
  import.meta.env.VITE_GOOGLE_MAPS_MAP_ID ||
  "DEMO_MAP_ID";

let loaderConfigured = false;

function configureGoogleMaps() {
  if (loaderConfigured) return;

  setOptions({
    key: API_KEY,
    v: "weekly",
    language: "es",
    region: "ES",
  });

  loaderConfigured = true;
}

// Marcador rojo de Wonders con balón blanco.

function createMarkerContent() {
  const marker = document.createElement("div");

  marker.className = "venue-map__pin";

  marker.innerHTML = `
    <svg
      viewBox="0 0 24 24"
      width="29"
      height="29"
      fill="none"
      stroke="currentColor"
      stroke-width="1.7"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 3a13 13 0 0 1 4 9" />
      <path d="M16 12a13 13 0 0 1-8 7" />
      <path d="M8 19a13 13 0 0 1-5-9" />
      <path d="M3 10a13 13 0 0 1 9-7" />
      <path d="M12 12 5 5" />
      <path d="M12 12 21 11" />
      <path d="M12 12 10 21" />
    </svg>
  `;

  return marker;
}

export default function VenueMap({ venue }) {
  const mapRef = useRef(null);

  const [activated, setActivated] = useState(false);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    if (!activated) return;

    if (!API_KEY) {
      setStatus("error");
      return;
    }

    let mounted = true;
    let markerInstance = null;

    async function initializeMap() {
      setStatus("loading");

      try {
        configureGoogleMaps();

        const [
          { Map, InfoWindow },
          { AdvancedMarkerElement },
          { Geocoder },
        ] = await Promise.all([
          importLibrary("maps"),
          importLibrary("marker"),
          importLibrary("geocoding"),
        ]);

        // Localizar la dirección exacta.
        const geocoder = new Geocoder();

        const response = await geocoder.geocode({
          address: venue.address,
          region: "ES",
        });

        const position =
          response.results?.[0]?.geometry?.location;

        if (!position) {
          throw new Error("Dirección no localizada");
        }

        if (!mounted || !mapRef.current) return;

        // Crear mapa.
        const map = new Map(mapRef.current, {
          center: position,
          zoom: 16,
          mapId: MAP_ID,
          mapTypeControl: false,
          streetViewControl: false,
          fullscreenControl: true,
          zoomControl: true,
          gestureHandling: "cooperative",
        });

        // Crear marcador personalizado.
        markerInstance = new AdvancedMarkerElement({
          map,
          position,
          title: venue.name,
        });

        markerInstance.append(createMarkerContent());

        // Ventana con información del pabellón.
        const infoContent = document.createElement("div");
        infoContent.className = "venue-map__info";

        const title = document.createElement("strong");
        title.textContent = venue.name;

        const address = document.createElement("p");
        address.textContent = venue.address;

        infoContent.append(title, address);

        const infoWindow = new InfoWindow({
          content: infoContent,
        });

        markerInstance.addListener("click", () => {
          infoWindow.open({
            anchor: markerInstance,
            map,
          });
        });

        setStatus("ready");
      } catch (error) {
        console.error("Error al cargar Google Maps:", error);

        if (mounted) {
          setStatus("error");
        }
      }
    }

    initializeMap();

    return () => {
      mounted = false;

      if (markerInstance) {
        markerInstance.map = null;
      }
    };
  }, [activated, venue.address, venue.name]);

  return (
    <div className="venue-map">

      {/* SUPERFICIE DEL MAPA */}

      <div
        ref={mapRef}
        className="venue-map__canvas"
        aria-label={`Mapa de ${venue.name}`}
      />

      {/* ESTADO INICIAL */}

      {status !== "ready" && (
        <div className="venue-map__placeholder">

          <MapPinned
            size={45}
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <h3>{venue.name}</h3>

          {status === "idle" && (
            <>
              <p>
                Explora la ubicación del pabellón.
              </p>

              <button
                type="button"
                onClick={() => setActivated(true)}
              >
                Cargar mapa
              </button>

              <small>
                El mapa se conecta a Google al activarlo.
              </small>
            </>
          )}

          {status === "loading" && (
            <p>Cargando mapa...</p>
          )}

          {status === "error" && (
            <>
              <p>
                No se ha podido cargar el mapa.
              </p>

              <a
                href={venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir en Google Maps
              </a>
            </>
          )}

        </div>
      )}

      {/* ENLACE EXTERNO */}

      {status === "ready" && (
        <a
          className="venue-map__external"
          href={venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir en Google Maps
          <ExternalLink size={15} aria-hidden="true" />
        </a>
      )}

    </div>
  );
}
