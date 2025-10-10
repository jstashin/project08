import React, { useMemo, useState, useEffect } from "react";
import { useLoaderData } from "react-router";
import App from "../AppCard/App";
import notFound from "/error-404.png";


const Apps = () => {
  const data = useLoaderData() || [];
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("none");
  const [searchLoading, setSearchLoading] = useState(false);


  useEffect(() => {
    setSearchLoading(true);
    const t = setTimeout(() => setSearchLoading(false), 300);
    return () => clearTimeout(t);
  }, [query, sort]);

  const filtered = useMemo(() => {
    let list = data.filter(a => a.title.toLowerCase().includes(query.toLowerCase()));
    if (sort === "high-low") list = [...list].sort((a,b) => b.downloads - a.downloads);
    if (sort === "low-high") list = [...list].sort((a,b) => a.downloads - b.downloads);
    return list;
  }, [data, query, sort]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">All Apps</h2>
          <p className="text-sm text-gray-500">{filtered.length} apps</p>
        </div>
        <div className="flex gap-3">
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search apps..." className="input input-bordered" />
          <select value={sort} onChange={e => setSort(e.target.value)} className="select select-bordered">
            <option value="none">Sort</option>
            <option value="high-low">Downloads: High - Low</option>
            <option value="low-high">Downloads: Low - High</option>
          </select>
        </div>
      </div>

      {searchLoading ? (
  <div className="flex justify-center items-center py-10">
   <span className="loading loading-bars loading-lg"></span>
    <span className="ml-3 text-gray-600">Searching...</span>
  </div>
) : (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
    {filtered.length > 0 ? (
      filtered.map((a) => <App key={a.id} app={a} />)
    ) : (
      <div className="text-center">
        <img src={notFound} alt="" />
      <p className="font-bold text-3xl text-center text-black">Opps!!App Not Found</p>
      <p>The app you are requesting is not found on our system.please try another apps</p>
      <Link to="/"><button>Go Back!</button></Link>
      </div>
    )}
  </div>
)}

    </div>
  );
};

export default Apps;
