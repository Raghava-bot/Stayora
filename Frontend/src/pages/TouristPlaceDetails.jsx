import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import API_BASE_URL from "../api/api";

// Custom Leaflet marker icon
const customIcon = L.icon({
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

function TouristPlaceDetails() {
  const { id } = useParams();

  const [place, setPlace] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPlace = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/tourist-places/api/${id}`
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to fetch place details"
          );
        }

        setPlace(result.data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [id]);

  if (loading) {
    return <p className="tourist-status">Loading place details...</p>;
  }

  if (error) {
    return <p className="tourist-error">{error}</p>;
  }

  if (!place) {
    return <p className="tourist-status">Tourist place not found.</p>;
  }

  // Get coordinates from database
  const latitude = Number(place.location?.latitude);
  const longitude = Number(place.location?.longitude);

  const hasValidCoordinates =
    Number.isFinite(latitude) &&
    Number.isFinite(longitude) &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180;

  // Google Maps directions URL
  const directionsUrl = hasValidCoordinates
    ? `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
    : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${place.name}, ${place.city}, ${place.state}, ${place.country}`
      )}`;

  return (
    <div className="tourist-place-details">

      <Link to="/tourist-places" className="back-link">
        â† Back to Tourist Places
      </Link>

      {/* Header */}
      <div className="tourist-details-header">
        <div>
          <span className="tourist-place-category">
            {place.category}
          </span>

          <h1>{place.name}</h1>

          <p>
            {place.city}, {place.state}, {place.country}
          </p>
        </div>
      </div>

      {/* Image Gallery */}
      <div className="tourist-details-gallery">
        {place.images?.length > 0 ? (
          place.images.map((image, index) => (
            <img
              key={image.filename || index}
              src={image.url}
              alt={`${place.name} - ${index + 1}`}
            />
          ))
        ) : (
          <img
            src="https://placehold.co/900x500?text=Tourist+Place"
            alt={place.name}
          />
        )}
      </div>

      <div className="tourist-details-content">

        {/* Description */}
        <section className="tourist-description">
          <h2>About this place</h2>
          <p>{place.description}</p>
        </section>

        {/* Visitor Information */}
        <section className="tourist-information">
          <h2>Visitor Information</h2>

          <div className="tourist-info-grid">

            <div>
              <h4>Entry Fee</h4>
              <p>
                {place.entryFee === 0
                  ? "Free Entry"
                  : `â‚¹${place.entryFee}`}
              </p>
            </div>

            <div>
              <h4>Visiting Hours</h4>
              <p>{place.visitingHours || "Not specified"}</p>
            </div>

            <div>
              <h4>Best Season</h4>
              <p>{place.bestSeason || "Not specified"}</p>
            </div>

            <div>
              <h4>Location</h4>
              <p>
                {place.city}, {place.state}
              </p>
            </div>

          </div>
        </section>

        {/* Interactive Map */}
        <section className="tourist-map-section">

          <div className="tourist-map-header">
            <div>
              <h2>Explore Location</h2>
              <p>
                Find {place.name} on the map.
              </p>
            </div>

            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-button"
            >
              Get Directions â†—
            </a>
          </div>

          {hasValidCoordinates ? (
            <MapContainer
              center={[latitude, longitude]}
              zoom={13}
              scrollWheelZoom={true}
              className="tourist-leaflet-map"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker
                position={[latitude, longitude]}
                icon={customIcon}
              >
                <Popup>
                  <strong>{place.name}</strong>
                  <br />
                  {place.city}, {place.state}
                </Popup>
              </Marker>

            </MapContainer>
          ) : (
            <p className="tourist-map-error">
              Location coordinates are not available for this place.
            </p>
          )}

        </section>

      </div>
    </div>
  );
}

export default TouristPlaceDetails;