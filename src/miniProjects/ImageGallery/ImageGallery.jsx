import { useEffect, useState } from "react";
import axios from "axios";

const ImageGallery = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/photos?_limit=12")
      .then((res) => {
        setImages(res.data);
        setError("");
      })
      .catch(() => {
        setError("Failed to load images");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div className="card">
      <h2>Mini Project 4: Image Gallery</h2>

      {loading && <p>Loading images...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <div className="gallery">
          {images.map((img) => (
            <img key={img.id} src={img.thumbnailUrl} alt={img.title} />
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageGallery;
