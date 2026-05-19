import React, { useEffect, useState } from "react";
import Moviecard from "./Moviecard";
import axios from "axios";
import Pagination from "./Pagination";

function Movies({ handleaddwatchlist, handleremovewatchlist, watchlist }) {
  const [movies, setmovies] = useState([]);
  const [pageno, setpageno] = useState(1);
  const [loading, setloading] = useState(true);
  const apiKey = import.meta.env.VITE_TMDB_API_KEY;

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
    setloading(true);
    if (!apiKey) {
      console.error(
        "Missing VITE_TMDB_API_KEY. Add it to .env and restart the dev server."
      );
      setloading(false);
      return;
    }

    axios
      .get(
        `https://api.themoviedb.org/3/movie/popular?api_key=${apiKey}&language=en-US&page=${pageno}`
      )
      .then((res) => {
        setmovies(res.data.results);
        setloading(false);
      });
  }, [pageno, apiKey]);
  return (
    <>
      <div className="p-4 ">
        <div className="text-2xl font-bold m-2 ">Trending Movies</div>
      </div>

      <div className="flex flex-row flex-wrap justify-around gap-1">
        {loading ? (
          <>
            {[...Array(8)].map((_, index) => (
              <div
                key={index}
                className="h-[40vh] w-[200px] bg-gray-700 rounded-xl animate-pulse"
              ></div>
            ))}
          </>
        ) : (
          movies.map((movieobj) => {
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
          })
        )}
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
