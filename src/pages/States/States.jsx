import React from 'react';

const States = () => {
    return (
        <div className='text-center bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>
            <div className='p-6'>
                <h1 className='text-white  text-3xl md:text-4xl lg:text-5xl'>Trusted By Millions, Built For You</h1>
            </div>
            <div className='flex flex-col sm:flex-row justify-center gap-6 mb-10 p-4'>
                <div className='text-white '>
                    <h5 className='text-sm sm:text-base'>Total Downloads</h5>
                    <h2 className='text-4xl sm:text-5xl font-bold'>29.6 M</h2>
                    <h5 className='text-sm sm:text-base'>21% More Than Last Month</h5>
                </div>
                <div className='text-white'>
                    <h5 className='text-sm sm:text-base'>Total Reviews</h5>
                    <h2 className='text-4xl sm:text-5xl font-bold'>906K</h2>
                    <h5 className='text-sm sm:text-base'>46% More Than Last Month</h5>
                </div>
                <div className='text-white'>
                    <h5 className='text-sm sm:text-base'>Active Apps</h5>
                    <h2 className='text-4xl sm:text-5xl font-bold'>125+</h2>
                    <h5 className='text-sm sm:text-base'>31 More Will Launch</h5>
                </div>
            </div>
        </div>
    );
};

export default States;
