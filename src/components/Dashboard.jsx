import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="container">
      <h1>React API Integration Dashboard</h1>
      <p>Select any module below:</p>

      <div className="nav-buttons">
        <Link to="/local-users">
          <button>Local Users</button>
        </Link>

        <Link to="/users-api">
          <button>Users API</button>
        </Link>

        <Link to="/fake-posts">
          <button>Fake API Posts</button>
        </Link>
      </div>
    </div>
  );
}

export default Dashboard;