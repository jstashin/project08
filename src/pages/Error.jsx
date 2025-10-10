import React from "react";
import { Link, useRouteError } from "react-router";
import errorImg from "/error-404.png"

const ErrorPage = () => {
  const error = useRouteError();
  return (
    <div className="h-screen flex flex-col items-center justify-center text-center">
      <img src={errorImg} alt="" className="w-100"/>
      <p className="mt-4 text-gray-600">
        {error?.statusText || "Oops,Page not found!"}</p>
      <Link to="/" className="btn mt-4 bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]">Go Back</Link>
    </div>
  );
};

export default ErrorPage;
