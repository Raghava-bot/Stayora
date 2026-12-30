import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import API_BASE_URL from "../api/api";

const categories = [
  "Historical",
  "Nature",
  "Adventure",
  "Spiritual",
  "Beaches",
  "Wildlife",
  "Waterfalls",
  "Hill Stations",
];

function EditTouristPlace() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    city: "",
    state: "",
    country: "India",
    category: "Nature",
    entryFee: 0,
    visitingHours: "",
    bestSeason: "",
    latitude: "",
    longitude: "",
  });

  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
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
          throw new Error(result.message || "Failed to fetch place");
        }

        const place = result.data;

        setFormData({
          name: place.name || "",
          description: place.description || "",
          city: place.city || "",
          state: place.state || "",
          country: place.country || "India",
          category: place.category || "Nature",
          entryFee: place.entryFee ?? 0,
          visitingHours: place.visitingHours || "",
          bestSeason: place.bestSeason || "",
          latitude: place.location?.latitude ?? "",
          longitude: place.location?.longitude ?? "",
        });

        setExistingImages(place.images || []);

      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPlace();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const selectedImages = Array.from(e.target.files || []);

    setNewImages(selectedImages);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (
      formData.latitude === "" ||
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      setError("Please enter a valid latitude between -90 and 90.");
      return;
    }

    if (
      formData.longitude === "" ||
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError("Please enter a valid longitude between -180 and 180.");
      return;
    }

    if (newImages.length > 5) {
      setError("You can upload a maximum of 5 images.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      newImages.forEach((image) => {
        data.append("images", image);
      });

      const response = await fetch(
        `${API_BASE_URL}/tourist-places/${id}`,
        {
          method: "PATCH",
          credentials: "include",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to update place");
      }

      alert("Tourist place updated successfully!");

      navigate("/admin/tourist-places");

    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <p className="tourist-status">Loading place details...</p>;
  }

  return (
    <div className="tourist-admin-form-page">

      <Link to="/admin/tourist-places" className="back-link">
        â† Back to Manage Places
      </Link>

      <h1>Edit Tourist Place</h1>
      <p>Update destination information and images.</p>

      {error && <p className="tourist-error">{error}</p>}

      <form onSubmit={handleSubmit} className="tourist-admin-form">

        <label>Place Name</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows="5"
          required
        />

        <div className="tourist-form-row">

          <div>
            <label>City</label>
            <input
              type="text"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label>State</label>
            <input
              type="text"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
          </div>

        </div>

        <label>Country</label>
        <input
          type="text"
          name="country"
          value={formData.country}
          onChange={handleChange}
          required
        />

        <label>Category</label>
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <label>Entry Fee (â‚¹)</label>
        <input
          type="number"
          name="entryFee"
          min="0"
          value={formData.entryFee}
          onChange={handleChange}
          required
        />

        <label>Visiting Hours</label>
        <input
          type="text"
          name="visitingHours"
          value={formData.visitingHours}
          onChange={handleChange}
        />

        <label>Best Season</label>
        <input
          type="text"
          name="bestSeason"
          value={formData.bestSeason}
          onChange={handleChange}
        />

        {/* Location Coordinates */}
        <h3>Location Coordinates</h3>

        <label>Latitude</label>
        <input
          type="number"
          name="latitude"
          step="any"
          min="-90"
          max="90"
          placeholder="Example: 18.3276"
          value={formData.latitude}
          onChange={handleChange}
          required
        />

        <label>Longitude</label>
        <input
          type="number"
          name="longitude"
          step="any"
          min="-180"
          max="180"
          placeholder="Example: 82.8765"
          value={formData.longitude}
          onChange={handleChange}
          required
        />

        <p>
          Update the exact coordinates of this tourist destination.
        </p>

        {/* Existing Images */}
        <label>Currently Uploaded Images</label>

        <div className="tourist-edit-image-grid">
          {existingImages.map((image, index) => (
            <img
              key={image._id || index}
              src={image.url}
              alt={`Existing image ${index + 1}`}
            />
          ))}
        </div>

        <label>Replace Images (Optional, Maximum 5)</label>

        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          multiple
          onChange={handleImageChange}
        />

        <p>
          {newImages.length > 0
            ? `${newImages.length} replacement image(s) selected`
            : "Existing images will be retained if no new images are selected."}
        </p>

        <button type="submit" disabled={submitting}>
          {submitting ? "Updating..." : "Update Tourist Place"}
        </button>

      </form>
    </div>
  );
}

export default EditTouristPlace;