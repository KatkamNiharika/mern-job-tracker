import { Link } from "react-router-dom";

function JobCard({ job, onDelete }) {
  const date = job.appliedDate
    ? new Date(job.appliedDate).toLocaleDateString()
    : "Not specified";

  return (
    <article className="job-card">
      <div className="job-card-top">
        <div>
          <h3>{job.company}</h3>
          <p className="job-role">{job.role}</p>
        </div>
        <span className={`badge badge-${job.status.toLowerCase()}`}>
          {job.status}
        </span>
      </div>

      <dl className="job-meta">
        <div>
          <dt>Location</dt>
          <dd>{job.location || "Not specified"}</dd>
        </div>
        <div>
          <dt>Type</dt>
          <dd>{job.jobType}</dd>
        </div>
        <div>
          <dt>Applied</dt>
          <dd>{date}</dd>
        </div>
      </dl>

      {job.description && <p className="job-notes">{job.description}</p>}

      <div className="job-actions">
        <Link to={`/edit-job/${job._id}`} className="btn btn-primary btn-small">
          Edit
        </Link>
        <button
          type="button"
          className="btn btn-danger btn-small"
          onClick={() => onDelete(job)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}

export default JobCard;
