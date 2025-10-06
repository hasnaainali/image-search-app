import React from "react";

function ImageCard({ image }) {
  return (
    <div className="card">
      <div className="image-wrapper">
        <img src={image.urls.small} alt={image.alt_description || "image"} />
      </div>
      <a href={image.links.html} target="_blank" rel="noreferrer">
        {image.alt_description || "View Image"}
      </a>
    </div>
  );
}

export default ImageCard;
