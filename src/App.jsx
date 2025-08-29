import "./App.css";
import Navbar from "./components/Navbar";
import Movies from "./components/Movies";
import Watchlist from "./components/Watchlist";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Banner from "./components/Banner";
import { useEffect, useState } from "react";

function App() {
  let [watchlist, setwatchlist] = useState([]);

  let handleaddwatchlist = (movieobj) => {
    let newwatchlist = [...watchlist, movieobj];
    localStorage.setItem("movieapp", JSON.stringify(newwatchlist));
    setwatchlist(newwatchlist);
    console.log(newwatchlist);
  };

  let handleremovewatchlist = (movieobj) => {
    let filteredwatchlist = watchlist.filter((movie) => {
      return movie.id != movieobj.id;
    });
    setwatchlist(filteredwatchlist);
    localStorage.setItem("movieapp", JSON.stringify(filteredwatchlist));
    console.log(filteredwatchlist);
  };

  useEffect(() => {
    let moviesfromlocalstorage = localStorage.getItem("movieapp");
    if (!moviesfromlocalstorage) {
      return;
    }
    setwatchlist(JSON.parse(moviesfromlocalstorage));
  }, []);

  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <>
                <Banner />
                <Movies
                  handleaddwatchlist={handleaddwatchlist}
                  handleremovewatchlist={handleremovewatchlist}
                  watchlist={watchlist}
                />
              </>
            }
          />
          <Route
            path="/watchlist"
            element={
              <Watchlist
                watchlist={watchlist}
                setwatchlist={setwatchlist}
                handleremovewatchlist={handleremovewatchlist}
              />
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
