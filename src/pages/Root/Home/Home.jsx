import React from "react";
import { useLoaderData, Link } from "react-router";
import Banner from "../../Banner/Banner";
import Apps from "../../Apps/Apps";
import States from "../../States/States";
import App from "../../AppCard/App";

const Home = () => {
  const data = useLoaderData() || [];
  const top8 = data.slice(0, 8);

  return (
    <div >
      <Banner></Banner>
    
    <div className="max-w-6xl mx-auto p-4">
      <section className="mt-8">
        <h2 className="text-2xl text-center font-bold mb-4">Trending Apps</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {top8.map(app => <App key={app.id} app={app} />)}
        </div>
        <div className="flex justify-center mt-6">
          <Link to="/main" className="btn bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] text-white">Show All</Link>
        </div>
      </section>
    </div>
    </div>
  );
};

export default Home
