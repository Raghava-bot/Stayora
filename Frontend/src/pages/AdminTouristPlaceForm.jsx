import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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

function AdminTouristPlaceForm() {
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

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    setImages(Array.from(e.target.files || []));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      formData.latitude === "" ||
      formData.longitude === ""
    ) {
      setError("Please provide latitude and longitude.");
      return;
    }

    const latitude = Number(formData.latitude);
    const longitude = Number(formData.longitude);

    if (
      !Number.isFinite(latitude) ||
      latitude < -90 ||
      latitude > 90
    ) {
      setError("Please enter a valid latitude between -90 and 90.");
      return;
    }

    if (
      !Number.isFinite(longitude) ||
      longitude < -180 ||
      longitude > 180
    ) {
      setError("Please enter a valid longitude between -180 and 180.");
      return;
    }

    if (images.length === 0) {
      setError("Please upload at least one image.");
      return;
    }

    if (images.length > 5) {
      setError("You can upload a maximum of 5 images.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = new FormData();

      Object.entries(formData).forEach(([key, value]) => {
        data.append(key, value);
      });

      images.forEach((image) => {
        data.append("images", image);
      });

      const response = await fetch(
        `${API_BASE_URL}/tourist-places`,
        {
          method: "POST",
          credentials: "include",
          body: data,
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || "Failed to create tourist place"
        );
      }

      alert("Tourist place added successfully!");
      navigate("/admin/tourist-places");

    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="tourist-admin-form-page">

      <Link to="/admin/tourist-places" className="back-link">
        â† Back to Manage Places
      </Link>

      <h1>Add Tourist Place</h1>
      <p>Add destination information and upload images.</p>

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
          required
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
          placeholder="Example: 9 AM - 5 PM"
          value={formData.visitingHours}
          onChange={handleChange}
        />

        <label>Best Season to Visit</label>
        <input
          type="text"
          name="bestSeason"
          placeholder="Example: October - March"
          value={formData.bestSeason}
          onChange={handleChange}
        />

        {/* Coordinates */}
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
          Enter the exact coordinates of the tourist destination.
        </p>

        <label>Upload Images (Maximum 5)</label>
        <input
          type="file"
          accept="image/png,image/jpeg,image/jpg"
          multiple
          onChange={handleImageChange}
          required
        />

        <p>{images.length} image(s) selected</p>

        <button type="submit" disabled={loading}>
          {loading ? "Adding Place..." : "Add Tourist Place"}
        </button>

      </form>
    </div>
  );
}

export default AdminTouristPlaceForm;