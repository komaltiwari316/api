import React, { useState, useEffect } from "react";
import axios from "axios";

const Movies = () => {
  const [movieData, setMovieData] = useState([]);

  const fetchProductData = async () => {
    try {
      const result = await axios.get("https://fooapi.com/api/movies");
      setMovieData(result.data.data);
      console.log(result.data.data);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchProductData();
  }, []);


  return (
    <div className="container mt-4">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3">
        {movieData.map((data, ind) => (
          <div className="col" key={data.id || ind}>
            <div className="card shadow-sm h-100">
              <img
                src={data.poster}
                alt={data.title}
                className="card-img-top img-fluid"
              />
              <div className="card-body">
                <h5 className="card-title">{data.title}</h5>
                <p className="card-text">{data.description}</p>
                <p className="card-text">Year:{data.year}</p>
                <p className="card-text">writer:{data.writer}</p>
                <p className="card-text">actors:{data.actors}</p>
                <div className="mt-3">
                  <button className="btn btn-primary">Buy Now</button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;