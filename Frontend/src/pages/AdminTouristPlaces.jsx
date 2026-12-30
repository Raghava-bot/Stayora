import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API_BASE_URL from "../api/api";

function AdminTouristPlaces() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPlaces = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${API_BASE_URL}/tourist-places/api/all`
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to fetch places");
      }

      setPlaces(result.data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlaces();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this tourist place?"
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `${API_BASE_URL}/tourist-places/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Failed to delete place");
      }

      setPlaces((previousPlaces) =>
        previousPlaces.filter((place) => place._id !== id)
      );

      alert("Tourist place deleted successfully.");
    } catch (err) {
      alert(err.message);
    }
  };

  if (loading) {
    return <p className="tourist-status">Loading places...</p>;
  }

  return (
    <div className="tourist-admin-page">
      <div className="tourist-admin-header">
        <div>
          <h1>Manage Tourist Places</h1>
          <p>Add, edit and manage tourist destinations.</p>
        </div>

        <Link
          to="/admin/tourist-places/new"
          className="tourist-admin-add-btn"
        >
          + Add New Place
        </Link>
      </div>

      {error && <p className="tourist-error">{error}</p>}

      {!error && places.length === 0 && (
        <p className="tourist-status">
          No tourist places available. Add your first place.
        </p>
      )}

      {places.length > 0 && (
        <div className="tourist-admin-table-wrapper">
          <table className="tourist-admin-table">
            <thead>
              <tr>
                <th>Image</th>
                <th>Name</th>
                <th>Location</th>
                <th>Category</th>
                <th>Entry Fee</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {places.map((place) => (
                <tr key={place._id}>
                  <td>
                    <img
                      src={
                        place.images?.[0]?.url ||
                        "https://placehold.co/100x70?text=No+Image"
                      }
                      alt={place.name}
                      className="tourist-admin-image"
                    />
                  </td>

                  <td>{place.name}</td>

                  <td>
                    {place.city}, {place.state}
                  </td>

                  <td>{place.category}</td>

                  <td>
                    {place.entryFee === 0
                      ? "Free"
                      : `â‚¹${place.entryFee}`}
                  </td>

                  <td className="tourist-admin-actions">
                    <Link
                      to={`/admin/tourist-places/${place._id}/edit`}
                      className="tourist-admin-edit-btn"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(place._id)}
                      className="tourist-admin-delete-btn"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default AdminTouristPlaces;