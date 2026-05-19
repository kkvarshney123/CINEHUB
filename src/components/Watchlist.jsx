import { useEffect, useState } from "react";

import genreids from "../utility/genre";

function Watchlist({ watchlist, setwatchlist, handleremovewatchlist }) {
  const [search, setsearch] = useState("");
  const [genrelist, setgenrelist] = useState(["All Genres"]);
  const [currgenre, setcurrgenre] = useState("All Genres");

  let handlesearch = (e) => {
    setsearch(e.target.value);
  };

  let handlefilter = (genre) => {
    setcurrgenre(genre);
  };

  let sortincreasing = () => {
    let sortedincreasing = watchlist.sort((movieA, movieB) => {
      return movieA.vote_average - movieB.vote_average;
    });
    setwatchlist([...sortedincreasing]);
  };

  let sortdecreasing = () => {
    let sorteddecreasing = watchlist.sort((movieA, movieB) => {
      return movieB.vote_average - movieA.vote_average;
    });
    setwatchlist([...sorteddecreasing]);
  };

  useEffect(() => {
    let temp = watchlist.map((movieobj) => {
      return genreids[movieobj.genre_ids[0]];
    });
    temp = new Set(temp);
    setgenrelist(["All Genres", ...temp]);
  }, [watchlist]);

  return (
    <>
      <div className="flex justify-center flex-wrap m-4">
        {genrelist.map((genre) => {
          return (
            <div
              onClick={() => handlefilter(genre)}
              className={
                currgenre == genre
                  ? " flex justify-center items-center mx-4 h-[3rem] w-[9rem] m-4 bg-blue-400 rounded-xl text-white font-bold"
                  : "flex justify-center items-center mx-4 h-[3rem] w-[9rem] m-4 bg-gray-400/50 rounded-xl text-white font-bold "
              }
            >
              {genre}
            </div>
          );
        })}
      </div>
      <br />
      <div className="flex justify-center my-4">
        <input
          onChange={handlesearch}
          value={search}
          type="text"
          placeholder="Search Movies"
          className="h-[3-rem] w-[18-rem] text-purple-900 bg-gray-200 outline-none px-4 py-2"
        />
      </div>
      <div className=" overflow-hidden rounded-lg border border-white-200 m-8">
        <table className="w-full text-center text-white-500">
          <thead className="border-b-2">
            <tr>
              <th>Name</th>
              <th className="flex justify-center">
                <div onClick={sortincreasing} className="p-2">
                  <i class="fa-solid fa-arrow-up"></i>
                </div>
                <div className="p-2">Ratings</div>
                <div onClick={sortdecreasing} className="p-2">
                  <i class="fa-solid fa-arrow-down"></i>
                </div>
              </th>

              <th>Popularity</th>
              <th>Genre</th>
            </tr>
          </thead>
          <tbody>
            {watchlist
              .filter((movieobj) => {
                if (currgenre == "All Genres") {
                  return true;
                } else {
                  return genreids[movieobj.genre_ids[0]] == currgenre;
                }
              })
              .filter((movieobj) => {
                return movieobj.title
                  .toLowerCase()
                  .includes(search.toLocaleLowerCase());
              })
              .map((movieobj) => {
                return (
                  <tr className="border-b-2">
                    <td className="flex items-center px-6 py-4">
                      <img
                        className="h-[6rem] w-[10rem]"
                        src={`https://image.tmdb.org/t/p/original/${movieobj.poster_path}`}
                      />
                      <div className="mx-10">{movieobj.title}</div>
                    </td>
                    <td>{movieobj.vote_average}</td>
                    <td>{movieobj.popularity}</td>
                    <td>{genreids[movieobj.genre_ids[0]]}</td>
                    <td
                      onClick={() => handleremovewatchlist(movieobj)}
                      className="text-red-500"
                    >
                      Delete
                    </td>
                  </tr>
                );
              })}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default Watchlist;
