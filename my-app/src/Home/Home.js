import { useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";
import { useContext } from "react";

function Home() {
  const navigate = useNavigate();
  const { currentUser, signout } = useContext(AuthContext);

  const handleSignup = () => {
    navigate("/signup");
  };

  const handleSignin = () => {
    navigate("/signin");
  };

  const handleUpdateProfile = () => {
    navigate("/updateProfile");
  };
  const handleLogout = () => {
    navigate("/Logout");
  };



  const backgroundStyle = {
    backgroundImage: "url('https://wallpapers.com/images/hd/professional-zoom-background-fwzwlf6jbuodqval.jpg')", // Update this path to your image file
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    minHeight: "100vh",
    // Optional: add some padding or color overlay
  };

  return (
    <div style={backgroundStyle}>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">

        <div className="container-fluid">
          <a className="navbar-brand" href="/">Navbar</a>
          <button
            className="navbar-toggler"
            type="button"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" href="/">Home</a>
              </li>
              {!currentUser ? (
                <><li className="nav-item">
                  <span
                    className="nav-link"
                    style={{ cursor: "pointer" }}
                    onClick={handleSignup}
                  >
                    Signup
                  </span>
                </li>
                  <li className="nav-item">
                    <span
                      className="nav-link"
                      style={{ cursor: "pointer" }}
                      onClick={handleSignin}
                    >
                      Signin
                    </span>
                  </li>
                </>
              ) :
                (
                  <>
                    <li className="nav-item">
                      <span
                        className="nav-link"
                        style={{ cursor: "pointer" }}
                        onClick={handleUpdateProfile}
                      >
                        UpdateProfile
                      </span>
                    </li>
                    <li className="nav-item">
                      <span
                        className="nav-link"
                        style={{ cursor: "pointer" }}
                        onClick={handleLogout}
                      >
                        Logout
                      </span>
                    </li></>
                )}
            </ul>
          </div>
        </div>
      </nav>
      {!currentUser?(
        <h1></h1>
      ):
      (
      <h1 className="text-white mt-5 text-center">Welcome Our Website {currentUser?.name}</h1>

      )}

    </div>
  );
}

export default Home;
