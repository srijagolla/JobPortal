import { useEffect, useMemo, useState } from "react";
import API from "../services/api";
import "./UserManager.css";

const emptyUser = {
  id: "",
  fullname: "",
  phoneNumber: "",
  email: "",
  password: "",
  role: "USER"
};

function UserManager() {

  const [users, setUsers] = useState([]);
  const [formData, setFormData] = useState(emptyUser);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isEditing = Boolean(formData.id);

  const sortedUsers = useMemo(() => {
    return [...users].sort(
      (a, b) => Number(a.id || 0) - Number(b.id || 0)
    );
  }, [users]);

  // ================= LOAD USERS =================

  const loadUsers = async () => {

    setLoading(true);
    setError("");

    try {

      const response = await API.get("/users");

      console.log("Users API Response:", response.data);

      if (Array.isArray(response.data)) {
        setUsers(response.data);
      } else if (Array.isArray(response.data.users)) {
        setUsers(response.data.users);
      } else {
        setUsers([]);
      }

    } catch (err) {

      console.error("Load Users Error:", err);

      setError("Unable to load users.");

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  // ================= INPUT =================

  const handleInput = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  // ================= ADD =================

  const addUser = () => {

    setFormData(emptyUser);
    setError("");
    setShowPopup(true);

  };

  // ================= EDIT =================

  const editUser = (user) => {

    setFormData({
      id: user.id || "",
      fullname: user.fullname || "",
      phoneNumber: user.phoneNumber || "",
      email: user.email || "",
      password: user.password || "",
      role: user.role || "USER"
    });

    setError("");
    setShowPopup(true);

  };

  // ================= DELETE =================

  const deleteUser = async (id) => {

    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {

      await API.delete(`/users/${id}`);

      await loadUsers();

    } catch (err) {

      console.error("Delete Error:", err);

      alert("Unable to delete user.");

    }
  };

  // ================= SAVE =================

  const saveUser = async (e) => {

    e.preventDefault();

    setSaving(true);
    setError("");

    const payload = {
      fullname: formData.fullname,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      password: formData.password,
      role: formData.role
    };

    try {

      if (isEditing) {

        await API.put(`/users/${formData.id}`, payload);

      } else {

        await API.post("/users", payload);

      }

      setShowPopup(false);

      setFormData(emptyUser);

      await loadUsers();

    } catch (err) {

      console.error("Save Error:", err);

      setError("Unable to save user.");

    } finally {

      setSaving(false);

    }
  };

  return (
    <div className="um">

      <div className="um-title">
        <h2>User Manager</h2>
      </div>

      {error && (
        <div className="um-error">
          {error}
        </div>
      )}

      <div className="um-table-area">

        <table className="um-table">

          <thead>
            <tr>
              <th>S#</th>
              <th>Full Name</th>
              <th>Phone Number</th>
              <th>Registered Email</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {loading ? (

              <tr>
                <td colSpan="5">
                  Loading users...
                </td>
              </tr>

            ) : sortedUsers.length === 0 ? (

              <tr>
                <td colSpan="5">
                  No users found.
                </td>
              </tr>

            ) : (

              sortedUsers.map((user, index) => (

                <tr key={user.id}>

                  <td>{index + 1}</td>

                  <td>{user.fullname}</td>

                  <td>{user.phoneNumber}</td>

                  <td>{user.email}</td>

                  <td>

                    <div className="um-actions">

                      <button
                        className="um-icon-btn um-edit"
                        onClick={() => editUser(user)}
                      >
                        Edit
                      </button>

                      <button
                        className="um-icon-btn um-delete"
                        onClick={() => deleteUser(user.id)}
                      >
                        Delete
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

      <button
        className="um-add-btn"
        onClick={addUser}
      >
        Add New
      </button>

      {showPopup && (

        <div className="um-popup">

          <form
            className="um-popup-window"
            onSubmit={saveUser}
          >

            <div className="um-popup-title">

              <span>
                {isEditing ? "Edit User" : "Add User"}
              </span>

              <button
                type="button"
                onClick={() => setShowPopup(false)}
              >
                X
              </button>

            </div>

            <div className="um-popup-content">

              <input
                type="text"
                name="fullname"
                placeholder="Full Name"
                value={formData.fullname}
                onChange={handleInput}
                required
              />

              <input
                type="text"
                name="phoneNumber"
                placeholder="Phone Number"
                value={formData.phoneNumber}
                onChange={handleInput}
                required
              />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleInput}
                required
              />

              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInput}
                required
              />

              <select
                name="role"
                value={formData.role}
                onChange={handleInput}
              >
                <option value="USER">USER</option>
                <option value="ADMIN">ADMIN</option>
                <option value="MANAGER">MANAGER</option>
              </select>

              <button
                className="um-save-btn"
                type="submit"
                disabled={saving}
              >
                {saving ? "Saving..." : "Save User"}
              </button>

            </div>

          </form>

        </div>

      )}

    </div>
  );
}

export default UserManager;