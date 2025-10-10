export const getInstalledApps = () => {
  const stored = localStorage.getItem('installedApps');
  return stored ? JSON.parse(stored) : [];
};


export const saveInstalledApp = (app) => {
  const current = getInstalledApps();
  const exists = current.find(item => item.id === app.id);

  if (!exists) {
    const updated = [...current, app];
    localStorage.setItem('installedApps', JSON.stringify(updated));
  }
};


export const removeInstalledApp = (id) => {
  const current = getInstalledApps();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem('installedApps', JSON.stringify(updated));
};
