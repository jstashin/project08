import React, { Component } from 'react';
import Root from '../../pages/Root/Root';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: "/",
    Component:Root,
  },
]);