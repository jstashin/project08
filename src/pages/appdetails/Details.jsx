import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import { ToastContainer, toast } from "react-toastify";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";
import { useApp } from "../../assets/hooks/useApps";
import { FaDownload, FaStar } from "react-icons/fa";
import { MdReviews } from "react-icons/md";


const Details = () => {
  const data = useLoaderData() || [];
  const apps = Array.isArray(data) ? data : data?.apps || [];

  const { id } = useParams();
  const app = apps.find(a => String(a.id) === String(id));

  const { installed, installApp } = useApp();
  const [isInstalled, setIsInstalled] = useState(false);

  useEffect(() => {
    setIsInstalled(installed.some(i => i.id === app?.id));
  }, [installed, app]);

  if (!app) {
    return <div className="p-8 text-center text-red-500 font-semibold">App not found.</div>;
  }

  const handleInstall = () => {
    installApp(app); // 
    toast.success(`${app.title} installed successfully!`);
    setIsInstalled(true);
  };

  const chartData = app.ratings.map(r => ({ name: r.name, value: r.count }));

  return (
    <div className="max-w-5xl mx-auto p-4">
      <ToastContainer position="top-right" autoClose={2000} />
      <div className="flex flex-col md:flex-row gap-6 items-start">
        <img
          src={app.image}
          alt={app.title}
          className="w-48 h-48 object-cover rounded"
        />
        <div className="flex-1">
          <h2 className="text-3xl font-bold">{app.title}</h2>
          <p className="text-gray-600">Developed by <span className="text-fuchsia-600">{app.companyName}</span></p>
<div className="divider"></div>
          <div className="flex gap-6 mt-4">
            <div>
              <FaDownload className="inline mr-1" />
               <div className="text-sm">Downloads</div>
              <h2 className="font-bold text-2xl">{app.downloads}M</h2>
              
            </div>
            <div>
              <FaStar className="inline mr-1" />
              <div className="text-sm">Avg Rating</div>
              <h2 className="font-bold text-2xl">{app.ratingAvg}</h2>
            </div>
            <div>
              <MdReviews className="inline mr-1"/>
              <div className="text-sm">Reviews</div>
              <h2 className="font-bold text-2xl">{app.reviews}K</h2>
              
            </div>
          </div>

          
          <div className="mt-6">
            <button
              onClick={handleInstall}
              disabled={isInstalled}
              className={`px-4 py-2 rounded text-white font-medium ${
                isInstalled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-[#8B5CF6] to-[#A855F7] hover:opacity-90"
              }`}
            >
              {isInstalled ? "Installed" : `Install Now (${app.size}MB)`}
            </button>
          </div>
        </div>
      </div>
 <div className="divider"></div>
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-2">Ratings</h3>
        <div style={{ width: "100%", height: 250 }}>
          <ResponsiveContainer>
            <BarChart
              data={[...chartData].reverse()}
              layout="vertical"
              
            >
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" />
              <Tooltip />
              <Bar
                dataKey="value"
                fill="#FF8C00"
                barSize={25}
                
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="divider"></div>

      
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-2">Description</h3>
        <p className="text-gray-700">{app.description}</p>
      </div>
    </div>
  );
};

export default Details;
