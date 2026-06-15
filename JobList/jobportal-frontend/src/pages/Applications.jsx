import axios from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import "../styles/Jobs.css";

const APPLICATION_API = axios.create({
  baseURL: "http://localhost:8002/jobapplication"
});

const emptyApplication = {
  id: "",
  companyname: "",
  jobtitle: "",
  jobdescription: "",
  location: "",
  salary: "",
  applicationdate: "",
  status: "1"
};

const statusLabels = {
  1: "Pending",
  2: "Interview",
  3: "Selected",
  4: "Rejected"
};

function getStoredToken() {
  let user = {};

  try {
    user = JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    user = {};
  }

  return (
    user.token ||
    user.Token ||
    user.jwt ||
    user.JWT ||
    user.accessToken ||
    user.access_token ||
    user.data?.token ||
    user.data?.Token ||
    localStorage.getItem("token") ||
    localStorage.getItem("Token") ||
    ""
  );
}

function normalizeApplication(application) {
  return {
    id: application._id || application.id || "",
    companyname: application.companyname || "",
    jobtitle: application.jobtitle || "",
    jobdescription: application.jobdescription || "",
    location: application.location || "",
    salary: application.salary || "",
    applicationdate: application.applicationdate || "",
    status: String(application.status || "1")
  };
}

function Applications() {
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState(emptyApplication);
  const [showPopup, setShowPopup] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const token = useMemo(() => getStoredToken(), []);
  const isEditing = Boolean(formData.id);

  const tableRows = useMemo(() => {
    return applications.map((application, index) => ({
      ...application,
      serial: index + 1,
      displayStatus:
        statusLabels[Number(application.status)] || application.status
    }));
  }, [applications]);

  const requestConfig = useMemo(() => ({
    headers: token ? { token } : {}
  }), [token]);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await APPLICATION_API.get(
        "/getallapplications/1/50",
        requestConfig
      );

      if (response.data?.code && response.data.code !== 200) {
        throw new Error(response.data.message || "Unable to load applications.");
      }

      if (Array.isArray(response.data)) {
        setApplications(response.data);
      } else if (Array.isArray(response.data?.applications)) {
        setApplications(response.data.applications);
      } else {
        setApplications([]);
      }
    } catch (err) {
      console.error("Load Applications Error:", err);
      setApplications([]);
      setError(err.message || "Unable to load applications from the service.");
    } finally {
      setLoading(false);
    }
  }, [requestConfig, token]);

  useEffect(() => {
    queueMicrotask(() => {
      loadApplications();
    });
  }, [loadApplications]);

  const handleInput = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const addApplication = () => {
    setFormData(emptyApplication);
    setError("");
    setShowPopup(true);
  };

  const editApplication = (application) => {
    setFormData(normalizeApplication(application));
    setError("");
    setShowPopup(true);
  };

  const saveApplication = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");

    const payload = {
      companyname: formData.companyname,
      jobtitle: formData.jobtitle,
      jobdescription: formData.jobdescription,
      location: formData.location,
      salary: formData.salary,
      applicationdate: formData.applicationdate,
      status: Number(formData.status)
    };

    try {
      let response;

      if (isEditing) {
        response = await APPLICATION_API.put(
          `/updateapplication/${formData.id}`,
          payload,
          requestConfig
        );
      } else {
        response = await APPLICATION_API.post(
          "/createapplication",
          payload,
          requestConfig
        );
      }

      if (response.data?.code && response.data.code !== 200) {
        throw new Error(response.data.message || "Unable to save application.");
      }

      await loadApplications();
      setShowPopup(false);
      setFormData(emptyApplication);
    } catch (err) {
      console.error("Save Application Error:", err);
      setError(err.message || "Unable to save application.");
    } finally {
      setSaving(false);
    }
  };

  const deleteApplication = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    try {
      const response = await APPLICATION_API.delete(
        `/deleteapplication/${id}`,
        requestConfig
      );

      if (response.data?.code && response.data.code !== 200) {
        throw new Error(response.data.message || "Unable to delete application.");
      }

      await loadApplications();
    } catch (err) {
      console.error("Delete Application Error:", err);
      alert(err.message || "Unable to delete application.");
    }
  };

  const searchApplications = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      await loadApplications();
      return;
    }

    try {
      const response = await APPLICATION_API.get(
        `/vectorsearch/${encodeURIComponent(search.trim())}`,
        requestConfig
      );

      if (response.data?.code && response.data.code !== 200) {
        throw new Error(response.data.message || "Unable to search applications.");
      }

      setApplications(response.data?.applications || []);
    } catch (err) {
      console.error("Search Applications Error:", err);
      setError(err.message || "Unable to search applications.");
    }
  };

  return (
    <div className="applications-page">
      <div className="applications-title">
        <h2>Applications</h2>

        <form className="applications-search" onSubmit={searchApplications}>
          <label htmlFor="application-search">
            Vector Search
          </label>

          <input
            id="application-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>
      </div>

      {error && (
        <div className="form-error">
          {error}
        </div>
      )}

      <div className="applications-table-area">
        <table className="applications-table">
          <thead>
            <tr>
              <th>S#</th>
              <th>Company</th>
              <th>Job</th>
              <th>Location</th>
              <th>Salary</th>
              <th>Application Date</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="8">
                  Loading applications...
                </td>
              </tr>
            ) : tableRows.length === 0 ? (
              <tr>
                <td colSpan="8">
                  No applications found.
                </td>
              </tr>
            ) : (
              tableRows.map((application) => (
                <tr key={application._id || application.id}>
                  <td>{application.serial}</td>
                  <td>{application.companyname}</td>
                  <td>{application.jobtitle}</td>
                  <td>{application.location}</td>
                  <td>{application.salary}</td>
                  <td>{application.applicationdate}</td>
                  <td>
                    <span className="status-pill">
                      {application.displayStatus}
                    </span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        className="icon-btn"
                        type="button"
                        onClick={() => editApplication(application)}
                      >
                        Edit
                      </button>

                      <button
                        className="icon-btn danger-icon"
                        type="button"
                        onClick={() =>
                          deleteApplication(application._id || application.id)
                        }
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

      <button className="applications-add-btn" onClick={addApplication}>
        Add New
      </button>

      {showPopup && (
        <div className="applications-popup">
          <form className="applications-popup-window" onSubmit={saveApplication}>
            <div className="applications-popup-title">
              <span>{isEditing ? "Update Application" : "New Application"}</span>

              <button type="button" onClick={() => setShowPopup(false)}>
                X
              </button>
            </div>

            <div className="applications-popup-content">
              <label>
                Company Name*
                <input
                  type="text"
                  name="companyname"
                  value={formData.companyname}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Job Title*
                <input
                  type="text"
                  name="jobtitle"
                  value={formData.jobtitle}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Description*
                <textarea
                  name="jobdescription"
                  value={formData.jobdescription}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Location*
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Salary*
                <input
                  type="text"
                  name="salary"
                  value={formData.salary}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Application Date*
                <input
                  type="date"
                  name="applicationdate"
                  value={formData.applicationdate}
                  onChange={handleInput}
                  required
                />
              </label>

              <label>
                Status*
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInput}
                >
                  <option value="1">Pending</option>
                  <option value="2">Interview</option>
                  <option value="3">Selected</option>
                  <option value="4">Rejected</option>
                </select>
              </label>

              <button className="applications-save-btn" disabled={saving}>
                {saving ? "Saving..." : "Save"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default Applications;
