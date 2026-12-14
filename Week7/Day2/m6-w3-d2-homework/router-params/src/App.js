import React from "react";
import { BrowserRouter as Router, Routes, Route, Link, Outlet, useParams } from "react-router-dom";
import { useState } from "react";
import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

const mediaList = {
  "1": {
    name: "Netflix",
    image: "https://upload.wikimedia.org/wikipedia/commons/6/69/Netflix_logo.svg"
  },
  "2": {
    name: "HBO Max",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/17/HBO_Max_Logo.svg"
  },
  "3": {
    name: "Hulu",
    image: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Hulu_Logo.svg"
  },
  "4": {
    name: "Prime Video",
    image: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Prime_Video.png"
  }
};

function App() {
  return (
    <Router>
      <div className="container mt-4">

        <h1>TV APPS</h1>

        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/media" element={<Media />}>
            <Route path=":id" element={<Child />} />
          </Route>

        </Routes>

      </div>
    </Router>
  );
}

function Home() {
  const [selectedMedia, setSelectedMedia] = useState("");

  return (
    <div className="row mt-4">

      {Object.entries(mediaList).map(([id, media]) => (
        <div className="col-md-3 text-center mb-4" key={id}>

          <img
            src={media.image}
            alt={media.name}
            onClick={() => setSelectedMedia(id)}
            style={{
              width: "150px",
              height: "100px",
              objectFit: "contain",
              cursor: "pointer"
            }}
          />

          {selectedMedia === id && (
            <h4 className="mt-3">{media.name}</h4>
          )}

        </div>
      ))}

    </div>
  );
}

function Media() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

function Child() {
  const { id } = useParams();

  const selectedMedia = mediaList[id];

  if (!selectedMedia) {
    return <h3>Media not found</h3>;
  }

  return (
    <div className="mt-4">
      <h3>You Selected: {selectedMedia.name}</h3>
    </div>
  );
}

export default App;
