import { useState, useEffect } from 'react';
import { getInstalledApps, saveInstalledApp, removeInstalledApp } from '../../utils/localStorage';


export const useApp = () => {
  const [installed, setInstalled] = useState([]);

  
  useEffect(() => {
    setInstalled(getInstalledApps());
  }, []);


  const installApp = (app) => {
    saveInstalledApp(app);
    setInstalled(getInstalledApps());
  };

  
  const uninstallApp = (id) => {
    removeInstalledApp(id);
    setInstalled(getInstalledApps());
  };

  return { installed, installApp, uninstallApp };
};
