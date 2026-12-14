import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,

} from "react-router-dom";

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

export default function App() {
  return (
    <Router>
      <div className="container mt-4">

        <h1>TV APPS</h1>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/media/:id" element={<Child />} />
        </Routes>
        

      </div>
    </Router>
  );
}


function Home() {
  const [selectedMedia, setSelectedMedia] = useState("");

  return (
    <div>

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

          </div>
        ))}

      </div>

      {/* Selected name appears below all images */}
      <div className="row">
        <div className="col-12 text-center">

          {selectedMedia && (
            <Child id={selectedMedia} />
          )}

        </div>
      </div>

    </div>
  );
}


function Child({ id }) {

  // Below this comment, there's one major key script missing
  // const { id } = useParams();

  const selectedMedia = mediaList[id];

  if (!selectedMedia) {
    return <h3>Media not found</h3>;
  }

  return (
    <div className="text-center mt-4">
      <h3>
        You Selected: <span>{selectedMedia.name}</span>
      </h3>
    </div>
  );
}