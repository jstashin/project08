import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../../pages/Root/Root";
import Home from "../../pages/Root/Home/Home";
import Apps from "../../pages/Apps/Apps";
import Details from "../../pages/appdetails/Details";
import Installation from "../../pages/Installation/Installation";
import MyInstallation from "../../pages/MyInstallation/MyInstallation";
import Error from "../../pages/Error";


export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    errorElement:<Error></Error>,
    children: [
      {
        index: true,
        loader: () => fetch("allApps.json"),
        path:"/",
        Component:Home,
      },
      {
        path: "/main",
        loader: () => fetch("./allApps.json"),
        Component:Apps,
      },
      {
        path: "/details/:id",
        loader: () => fetch("./allApps.json"),
        Component:Details,
      },
      {
        path: "/installation",
        Component:Installation,
      },
      {
        path: "/my-installation",
      Component:MyInstallation,
      }
    ]
  }
]);
