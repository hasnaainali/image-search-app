import React from "react";
import ImageCard from "./ImageCard";

function ImageGrid({ images }) {
  return (
    <div className="showData">
      {images.length === 0 ? (
        <h2 style={{ textAlign: "center" }}>Please search for images</h2>
      ) : (
        images.map((img) => <ImageCard key={img.id} image={img} />)
      )}
    </div>
  );
}

export default ImageGrid;
