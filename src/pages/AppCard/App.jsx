import React from "react";
import { Link } from "react-router";
import { FaDownload, FaStar } from "react-icons/fa";

const App= ({ app }) => {
  return (
    <Link to={`/details/${app.id}`}>
      <div className="card bg-base-100 shadow-sm hover:scale-110 transition ease-in-out p-3 rounded">
        <img src={app.image} alt={app.title} className="w-full h-36 object-cover rounded" />
        <h3 className="mt-2 font-semibold">{app.title}</h3>
        <p className="text-sm text-gray-500">{app.companyName}</p>
        <div className="flex justify-between items-center mt-2">
          <span className="text-sm"><FaDownload className="inline mr-1" />{app.downloads}M</span>
          <span className="text-sm"><FaStar className="inline mr-1" />{app.ratingAvg}</span>
        </div>
      </div>
    </Link>
  );
};

export default App;

