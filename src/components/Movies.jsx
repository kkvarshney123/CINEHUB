import React, { useEffect, useState } from "react";
import Moviecard from "./Moviecard";
import axios from "axios";
import Pagination from "./Pagination";

function Movies({ handleaddwatchlist, handleremovewatchlist, watchlist }) {
  const [movies, setmovies] = useState([]);
  const [pageno, setpageno] = useState(1);

  const handleprev = () => {
    if (pageno == 1) {
      setpageno(pageno);
    } else {
      setpageno(pageno - 1);
    }
  };

  const handlenext = () => {
    setpageno(pageno + 1);
  };

  useEffect(() => {
    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=454cfb75b9e43a3bc3097b0fcc02ebb9&language=en-US&page=${pageno}`
      )
      .then((res) => {
        setmovies(res.data.results);
      });
  }, [pageno]);
  return (
    <>
      <div className="p-4 ">
        <div className="text-2xl font-bold m-2 ">Trending Movies</div>
      </div>

      <div className="flex flex-row flex-wrap justify-around gap-1">
        {movies.map((movieobj) => {
          return (
            <Moviecard
              key={movieobj.id}
              watchlist={watchlist}
              movieobj={movieobj}
              poster_path={movieobj.poster_path}
              name={movieobj.original_title}
              handleaddwatchlist={handleaddwatchlist}
              handleremovewatchlist={handleremovewatchlist}
            />
          );
        })}
      </div>
      <Pagination
        pageno={pageno}
        handlenext={handlenext}
        handleprev={handleprev}
      />
    </>
  );
}

export default Movies;
