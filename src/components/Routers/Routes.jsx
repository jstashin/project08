import React, { Component } from 'react';
import Root from '../../pages/Root/Root';
import { createBrowserRouter } from 'react-router';
import Home from '../../pages/Root/Home/Home';
import Apps from '../../pages/Apps/Apps';
import Installation from '../../pages/Installation/Installation';
import Details from '../../pages/appdetails/Details';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
    children:[
      {
        index:true,
        loader:()=>fetch('topApps.json'),
        path:"/",
        Component:Home,
      },
      {
        path:"/apps",
        Component:Apps,
      },
      {
        path:"/installation",
        Component:Installation,
      },
      {
      loader:()=>fetch('topApps.json'),
      path:"/details/:id",
      Component:Details,
      }

      
    ]
  },
]);