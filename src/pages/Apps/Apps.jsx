import React, { Suspense } from 'react';
import App from '../App/App';

const Apps = ({data}) => {
    return (
        <div>
            <div className='text-center'>
            <h1 className='text-3xl text-black font-bold '>Trending Apps</h1>
            <h5 className='p-6'>Explore All Trending Apps on the Market Developed by us</h5>
        </div>
        <div>
            <Suspense fallback={<p>Loading....</p>}>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4'>
               { data.map((singleApp)=><App key={singleApp.appId} singleApp={singleApp}></App>)}
            </div>

            </Suspense>

        </div>
        <div className='flex justify-center mb-9'> 
            <button className="btn btn-xs  sm:btn-sm md:btn-md lg:btn-lg xl:btn-xl bg-gradient-to-r from-[#8B5CF6] to-[#A855F7]">Show All</button></div>

        </div>
    );
};

export default Apps;