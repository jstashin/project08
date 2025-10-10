import React from "react";
import { toast, ToastContainer } from "react-toastify";
import { useApp } from "../../assets/hooks/useApps";
import { FaDownload, FaStar } from "react-icons/fa";

const MyInstallation = () => {
  const { installed, uninstallApp } = useApp();

  const handleUninstall = (id, title) => {
    uninstallApp(id);
    toast.info(`${title} has been uninstalled.`);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 mb-3">
      <ToastContainer />
      {installed.length === 0 ? (
        <p>No apps installed yet.</p>
      ) : (
        <div className="grid grid-cols-1">
          {installed.map(app => (
            <div key={app.id} className="border rounded p-4 text-center shadow">
              <div className="flex justify-between">
              <div className="flex">
              <img
                src={app.image}
                alt={app.title}
                className="w-10 h-10 object-cover mx-auto mb-2 rounded"
              />
              <div>
              <h3 className="font-semibold">{app.title}</h3>
              <div className="flex justify-between items-center mt-2">
                        <span className="text-sm"><FaDownload className="inline mr-1" />{app.downloads}M</span>
                        <span className="text-sm"><FaStar className="inline mr-1" />{app.ratingAvg}</span>
                      </div>
              </div>
              </div>
              <div>
              <button
                onClick={() => handleUninstall(app.id, app.title)}
                className="mt-2 bg-red-500 hover:bg-red-600 text-white py-1 px-3 rounded"
              >
                Uninstall
              </button>
              </div>
            </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyInstallation;

