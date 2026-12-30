import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API_BASE_URL from "../api/api";

const categories = [
  "All",
  "Historical",
  "Nature",
  "Adventure",
  "Spiritual",
  "Beaches",
  "Wildlife",
  "Waterfalls",
  "Hill Stations",
];

// Calculate distance between two geographical coordinates
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const earthRadius = 6371;

  const toRadians = (degree) => (degree * Math.PI) / 180;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
};

function TouristPlaces() {
  const [places, setPlaces] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Nearby location states
  const [userLocation, setUserLocation] = useState(null);
  const [locationLoading, setLocationLoading] = useState(false);
  const [locationError, setLocationError] = useState("");
  const [radius, setRadius] = useState(25);

  // Fetch tourist places
  useEffect(() => {
    const controller = new AbortController();

    const fetchPlaces = async () => {
      try {
        setLoading(true);
        setError("");

        const params = new URLSearchParams();

        if (search.trim()) {
          params.append("search", search.trim());
        }

        if (category !== "All") {
          params.append("category", category);
        }

        const response = await fetch(
          `${API_BASE_URL}/tourist-places/api/all?${params.toString()}`,
          { signal: controller.signal }
        );

        const result = await response.json();

        if (!response.ok) {
          throw new Error(
            result.message || "Failed to fetch tourist places"
          );
        }

        setPlaces(result.data || []);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    const timeout = setTimeout(fetchPlaces, 300);

    return () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [search, category]);

  // Get user's current location
  const handleFindNearby = () => {
    if (!navigator.geolocation) {
      setLocationError(
        "Your browser does not support location services."
      );
      return;
    }

    setLocationLoading(true);
    setLocationError("");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        setLocationLoading(false);
      },
      (err) => {
        let message = "Unable to access your location.";

        if (err.code === 1) {
          message =
            "Location permission denied. Please allow location access in your browser.";
        } else if (err.code === 2) {
          message = "Your current location is unavailable.";
        } else if (err.code === 3) {
          message = "Location request timed out. Please try again.";
        }

        setLocationError(message);
        setLocationLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 60000,
      }
    );
  };

  // Calculate distances and filter nearby places
  const nearbyPlaces = useMemo(() => {
    if (!userLocation) {
      return places;
    }

    return places
      .map((place) => {
        const latitude = Number(place.location?.latitude);
        const longitude = Number(place.location?.longitude);

        const hasCoordinates =
          Number.isFinite(latitude) &&
          Number.isFinite(longitude) &&
          latitude >= -90 &&
          latitude <= 90 &&
          longitude >= -180 &&
          longitude <= 180;

        if (!hasCoordinates) {
          return null;
        }

        const distance = calculateDistance(
          userLocation.latitude,
          userLocation.longitude,
          latitude,
          longitude
        );

        return {
          ...place,
          distance,
        };
      })
      .filter((place) => place !== null)
      .filter((place) => place.distance <= radius)
      .sort((a, b) => a.distance - b.distance);
  }, [places, userLocation, radius]);

  const clearLocation = () => {
    setUserLocation(null);
    setLocationError("");
    setRadius(25);
  };

  return (
    <div className="tourist-places-page">

      {/* Header */}
      <section className="tourist-places-header">
        <h1>Explore Amazing Places</h1>

        <p>
          Discover beautiful destinations, historical places, nature,
          adventure and more.
        </p>
      </section>

      {/* Search and Category */}
      <section className="tourist-places-controls">

        <input
          type="text"
          placeholder="Search places or destinations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

      </section>

      {/* Nearby Places Section */}
      <section className="nearby-search-section">

        <div className="nearby-search-content">

          <div>
            <h2>Explore Places Near You</h2>

            <p>
              Discover tourist destinations around your current location.
            </p>
          </div>

          <button
            type="button"
            className="nearby-location-button"
            onClick={handleFindNearby}
            disabled={locationLoading}
          >
            {locationLoading
              ? "Finding Location..."
              : "ðŸ“ Use My Location"}
          </button>

        </div>

        {locationError && (
          <p className="tourist-error">{locationError}</p>
        )}

        {userLocation && (
          <div className="nearby-filter">

            <div>
              <label htmlFor="nearby-radius">
                Search Radius
              </label>

              <select
                id="nearby-radius"
                value={radius}
                onChange={(e) => setRadius(Number(e.target.value))}
              >
                <option value={10}>Within 10 km</option>
                <option value={25}>Within 25 km</option>
                <option value={50}>Within 50 km</option>
                <option value={100}>Within 100 km</option>
              </select>
            </div>

            <button
              type="button"
              className="clear-location-button"
              onClick={clearLocation}
            >
              Clear Location
            </button>

          </div>
        )}

      </section>

      {/* Loading */}
      {loading && (
        <p className="tourist-status">Loading places...</p>
      )}

      {/* API Error */}
      {!loading && error && (
        <p className="tourist-error">{error}</p>
      )}

      {/* No Places */}
      {!loading &&
        !error &&
        !userLocation &&
        places.length === 0 && (
          <p className="tourist-status">
            No tourist places found. Try another search.
          </p>
        )}

      {/* Nearby Results */}
      {!loading &&
        !error &&
        userLocation &&
        nearbyPlaces.length === 0 && (
          <p className="tourist-status">
            No tourist places found within {radius} km.
            Try increasing your search radius.
          </p>
        )}

      {/* Tourist Places Grid */}
      {!loading &&
        !error &&
        (userLocation ? nearbyPlaces.length > 0 : places.length > 0) && (

          <>
            {userLocation && (
              <div className="nearby-results-heading">
                <h2>Nearby Destinations</h2>

                <p>
                  {nearbyPlaces.length} place(s) found within {radius} km,
                  sorted by distance.
                </p>
              </div>
            )}

            <section className="tourist-places-grid">

              {(userLocation ? nearbyPlaces : places).map((place) => (

                <Link
                  to={`/tourist-places/${place._id}`}
                  className="tourist-place-card"
                  key={place._id}
                >

                  {/* Image Gallery */}
                  <div className="tourist-card-gallery">

                    {place.images?.length > 0 ? (
                      place.images.map((image, index) => (
                        <img
                          key={image._id || index}
                          src={image.url}
                          alt={`${place.name} ${index + 1}`}
                        />
                      ))
                    ) : (
                      <img
                        src="https://placehold.co/600x400?text=Tourist+Place"
                        alt={place.name}
                      />
                    )}

                  </div>

                  {/* Card Content */}
                  <div className="tourist-place-card-content">

                    <span className="tourist-place-category">
                      {place.category}
                    </span>

                    <h3>{place.name}</h3>

                    <p>
                      {place.city}, {place.state}
                    </p>

                    <p className="tourist-place-fee">
                      {place.entryFee === 0
                        ? "Free Entry"
                        : `Entry Fee: â‚¹${place.entryFee}`}
                    </p>

                    {userLocation && (
                      <p className="nearby-distance">
                        ðŸ“ {place.distance.toFixed(2)} km away
                      </p>
                    )}

                  </div>

                </Link>

              ))}

            </section>
          </>
        )}

    </div>
  );
}

export default TouristPlaces;