import { useLocation } from "react-router-dom";

function Profile({setIsDarkMode,isDarkMode}) {

    const location = useLocation();
    const {user} = location.state || {};
    return (
        <div>
            <button
        onClick={() => setIsDarkMode(prev => !prev)}
        style={{
          padding: "8px 16px",
          background: "black",
          color: "white",
          border: "none",
          cursor: "pointer",
          margin: "20px"
        }}
      >
        {isDarkMode ? "Dark Mode" : "Light Mode"}
      </button>
            <h1>Tekrar Hoşgeldin,{user?.firstName}</h1>
             
        </div>
    )
}

export default Profile;