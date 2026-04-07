import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function FakePostList() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedUserId, setSelectedUserId] = useState("all");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      const response = await axios.get("https://dummyjson.com/posts");
      setPosts(response.data.posts);
      setFilteredPosts(response.data.posts);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch fake posts");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleFilter = (value) => {
    setSelectedUserId(value);

    if (value === "all") {
      setFilteredPosts(posts);
    } else {
      const filtered = posts.filter((post) => post.userId === Number(value));
      setFilteredPosts(filtered);
    }
  };

  const uniqueUserIds = [...new Set(posts.map((post) => post.userId))];

  return (
    <div className="container">
      <h2>Fake API Posts</h2>
      <Link to="/">
        <button>Back</button>
      </Link>
      <button onClick={fetchPosts}>Refresh Posts</button>

      <div style={{ marginTop: "15px", marginBottom: "20px" }}>
        <label><strong>Filter by User ID: </strong></label>
        <select
          value={selectedUserId}
          onChange={(e) => handleFilter(e.target.value)}
        >
          <option value="all">All</option>
          {uniqueUserIds.map((id) => (
            <option key={id} value={id}>
              User {id}
            </option>
          ))}
        </select>
      </div>

      {loading && <p>Loading fake posts...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="card-container">
          {filteredPosts.map((post) => (
            <div className="card" key={post.id}>
              <h3>{post.title}</h3>
              <p>{post.body}</p>
              <p><strong>User ID:</strong> {post.userId}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default FakePostList;