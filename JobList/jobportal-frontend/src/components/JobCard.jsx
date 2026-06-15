import "../styles/Jobs.css";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <h3>{job.title}</h3>
      <p><b>Company:</b> {job.company}</p>
      <p><b>Location:</b> {job.location}</p>
      <p><b>Skills:</b> {job.skills}</p>
      <p>{job.description}</p>

      <button className="apply-btn">Apply</button>
    </div>
  );
}

export default JobCard;