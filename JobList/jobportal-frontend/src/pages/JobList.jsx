import "../styles/Jobs.css";

function JobList() {

  const jobs = [
    {
      id: 1,
      title: "Java Developer",
      company: "TCS",
      location: "Hyderabad"
    },
    {
      id: 2,
      title: "React Developer",
      company: "Infosys",
      location: "Bangalore"
    },
    {
      id: 3,
      title: "Python Developer",
      company: "Wipro",
      location: "Chennai"
    }
  ];

  return (

    <div className="page-card">

      <h2>Job Listings</h2>

      <table className="data-table">

        <thead>

          <tr>

            <th>ID</th>

            <th>Job Title</th>

            <th>Company</th>

            <th>Location</th>

          </tr>

        </thead>

        <tbody>

          {jobs.map((job) => (

            <tr key={job.id}>

              <td>{job.id}</td>

              <td>{job.title}</td>

              <td>{job.company}</td>

              <td>{job.location}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default JobList;
