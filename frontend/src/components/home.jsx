import Navbar from "./Navbar";
import "../Styles/home.css";

export default function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <Navbar />
      <div className="home">
        <div className="home-header">
          <h1 className="home-title">
            Welcome back, <span>{user?.name}</span>
          </h1>
          <p className="home-sub"  style={{color: "white" }}>
            Signed in as <strong>{user?.role}</strong>
          </p>
        </div>

        <div className="home-cards">
          <div className="home-card">
            <div className="home-card-icon">📅</div>
            <p className="home-card-label">Upcoming Events</p>
            <p className="home-card-val">—</p>
          </div>
          <div className="home-card">
            <div className="home-card-icon">👥</div>
            <p className="home-card-label">Total Players</p>
            <p className="home-card-val">—</p>
          </div>
          <div className="home-card">
            <div className="home-card-icon">📢</div>
            <p className="home-card-label">Announcements</p>
            <p className="home-card-val">—</p>
          </div>
        </div>
      </div>
    </>
  );
}