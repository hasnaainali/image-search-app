import React, { useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import ImageGrid from "./components/ImageGrid";
import "./index.css";

function App() {
  const [images, setImages] = useState([]);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const API_KEY = process.env.REACT_APP_UNSPLASH_KEY;

  const getImages = async (searchValue, pageNo = 1) => {
    if (!searchValue) {
      setImages([]);
      return;
    }

    const url = `https://api.unsplash.com/search/photos?query=${searchValue}&page=${pageNo}&per_page=28&client_id=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    if (pageNo === 1) {
      setImages(data.results);
    } else {
      setImages((prev) => [...prev, ...data.results]);
    }
  };

  const handleSearch = (value) => {
    setQuery(value);
    setPage(1);
    getImages(value, 1);
  };

  const handleLoadMore = () => {
    const newPage = page + 1;
    setPage(newPage);
    getImages(query, newPage);
  };

  return (
    <div className="container">
      <Navbar />
      <SearchBar onSearch={handleSearch} />
      <ImageGrid images={images} />
      {images.length > 0 && (
        <div className="loadMore">
          <button onClick={handleLoadMore}>Show More</button>
        </div>
      )}
    </div>
  );
}

export default App;