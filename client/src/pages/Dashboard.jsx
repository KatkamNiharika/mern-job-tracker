import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API, { getErrorMessage } from "../services/api";
import JobCard from "../components/JobCard";
import { JOB_STATUSES, JOB_TYPES } from "../utils/constants";

const emptyStats = { total: 0, Applied: 0, Interview: 0, Selected: 0, Rejected: 0 };

function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [stats, setStats] = useState(emptyStats);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [reloadKey, setReloadKey] = useState(0);

  // Wait 300 ms after typing stops before calling the API
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search.trim()), 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Search and filtering happen on the server (GET /jobs?search=&status=&jobType=)
  useEffect(() => {
    let ignore = false;

    const load = async () => {
      const params = {};
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter !== "All") params.status = statusFilter;
      if (typeFilter !== "All") params.jobType = typeFilter;

      try {
        const [jobsRes, statsRes] = await Promise.all([
          API.get("/jobs", { params }),
          API.get("/jobs/stats"),
        ]);
        if (ignore) return;
        setJobs(jobsRes.data.jobs);
        setStats(statsRes.data.stats);
        setError("");
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err, "Failed to load applications"));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    load();
    return () => {
      ignore = true;
    };
  }, [debouncedSearch, statusFilter, typeFilter, reloadKey]);

  const handleDelete = async (job) => {
    if (!window.confirm(`Delete your application to ${job.company}?`)) return;

    try {
      await API.delete(`/jobs/${job._id}`);
      setReloadKey((key) => key + 1);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete application"));
    }
  };

  const hasFilters = debouncedSearch || statusFilter !== "All" || typeFilter !== "All";

  if (loading) return <p className="muted">Loading your applications...</p>;

  return (
    <>
      <div className="page-header">
        <h1>Dashboard</h1>
        <Link to="/add-job" className="btn btn-primary">Add application</Link>
      </div>

      {error && <p className="error-message" role="alert">{error}</p>}

      <section className="stats-container" aria-label="Application statistics">
        <div className="stat-card stat-total">
          <span>Total</span>
          <strong>{stats.total}</strong>
        </div>
        {JOB_STATUSES.map((status) => (
          <div className={`stat-card stat-${status.toLowerCase()}`} key={status}>
            <span>{status}</span>
            <strong>{stats[status]}</strong>
          </div>
        ))}
      </section>

      <h2>My applications</h2>

      <div className="filters">
        <input
          type="search"
          placeholder="Search by company or role"
          aria-label="Search by company or role"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select aria-label="Filter by status" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="All">All statuses</option>
          {JOB_STATUSES.map((s) => (
            <option key={s} value={s}>{s}</option>
          ))}
        </select>

        <select aria-label="Filter by job type" value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
          <option value="All">All job types</option>
          {JOB_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {jobs.length === 0 ? (
        <div className="empty-state">
          {hasFilters ? (
            <p>No applications match these filters.</p>
          ) : (
            <>
              <p>You haven't added any applications yet.</p>
              <Link to="/add-job" className="btn btn-primary">Add your first application</Link>
            </>
          )}
        </div>
      ) : (
        <div className="jobs-container">
          {jobs.map((job) => (
            <JobCard key={job._id} job={job} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </>
  );
}

export default Dashboard;
