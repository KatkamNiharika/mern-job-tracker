import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import API, { getErrorMessage } from "../services/api";
import JobForm from "../components/JobForm";

function EditJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    const fetchJob = async () => {
      try {
        const { data } = await API.get(`/jobs/${id}`);
        if (!ignore) setJob(data.job);
      } catch (err) {
        if (!ignore) setError(getErrorMessage(err, "Failed to load application"));
      } finally {
        if (!ignore) setLoading(false);
      }
    };

    fetchJob();
    return () => {
      ignore = true;
    };
  }, [id]);

  const handleSubmit = async (formData) => {
    setError("");
    try {
      await API.put(`/jobs/${id}`, formData);
      navigate("/dashboard");
    } catch (err) {
      setError(getErrorMessage(err, "Failed to update application"));
    }
  };

  if (loading) return <p className="muted">Loading application...</p>;

  if (!job) {
    return (
      <div className="empty-state">
        <p className="error-message">{error || "Application not found"}</p>
        <Link to="/dashboard" className="btn btn-primary">Back to dashboard</Link>
      </div>
    );
  }

  return (
    <JobForm
      title="Edit application"
      initialValues={{
        company: job.company,
        role: job.role,
        location: job.location || "",
        jobType: job.jobType,
        status: job.status,
        appliedDate: job.appliedDate ? job.appliedDate.slice(0, 10) : "",
        description: job.description || "",
      }}
      submitLabel="Update application"
      savingLabel="Updating..."
      onSubmit={handleSubmit}
      error={error}
    />
  );
}

export default EditJob;
