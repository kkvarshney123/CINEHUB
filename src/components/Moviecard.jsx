import React from "react";

function Moviecard({
  movieobj,
  poster_path,
  name,
  handleaddwatchlist,
  handleremovewatchlist,
  watchlist,
}) {
  function doescontain(movieobj) {
    for (let i = 0; i < watchlist.length; i++) {
      if (watchlist[i].id == movieobj.id) {
        return true;
      }
    }
    return false;
  }

  return (
    <div
      className="h-[40vh] w-[200px] bg-center bg-cover  rounded-xl hover:scale-110 duration-300 hover:cursor-pointer flex flex-col justify-between items-end"
      style={{
        backgroundImage: `url(https://image.tmdb.org/t/p/original/${poster_path})`,
      }}
    >
      {doescontain(movieobj) ? (
        <div
          onClick={() => handleremovewatchlist(movieobj)}
          className="m-4 flex justify-center h-6 w-6 rounded-lg bg-gray-900/60"
        >
          &#10060;
        </div>
      ) : (
        <div
          onClick={() => handleaddwatchlist(movieobj)}
          className="m-4 flex justify-center h-6 w-6 rounded-lg bg-gray-900/60"
        >
          &#128525;
        </div>
      )}

      <div className="text-white text-xl rounded-xl w-full p-2 bg-gray-900/60 text-center ">
        {name}
      </div>
    </div>
  );
}

export default Moviecard;
