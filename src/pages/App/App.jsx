import React from 'react';
import { FaDownload } from "react-icons/fa6";
import { FaStar } from "react-icons/fa";
import { Link } from 'react-router';

const App = ({singleApp}) => {
    const{image,title,downloads,ratingAvg,appId}=singleApp;

    return (
        <Link to={`/details/${appId}`}>
        <div>
            <div className="card bg-base-100 w-70 shadow-sm">
  <figure>
    <img className='h-[150px]'
      src={image}
      alt="" />
  </figure>
  <div className="card-body">
    <h2 className="card-title">
      {title}
      </h2>
   <div className="card-actions justify-between">
    <div className="badge badge-outline"><FaDownload />{downloads}</div>
      <div className="badge badge-outline"><FaStar />{ratingAvg}</div>
     
    </div>
  </div>
</div>
            
        </div></Link>
    );
};

export default App;