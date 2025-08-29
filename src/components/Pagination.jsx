import React from "react";

function Pagination({handlenext,handleprev,pageno}) {
  return (
    <div className="bg-gray-900 p-3 mt-4 flex justify-center">
      <div  onClick={handleprev} className="px-8">
        <i className="fa-solid fa-arrow-left"></i>
      </div>
      <div className="font-bold">{pageno}</div>

      <div onClick={handlenext} className="px-8">
        <i className="fa-solid fa-arrow-right"></i>
      </div>
    </div>
  );
}

export default Pagination;
