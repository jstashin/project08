import React from 'react';
import { useLoaderData, useParams } from 'react-router';

const Details = () => {
    const {id}=useParams();
    const appId=parseInt(id);
    const data=useLoaderData();
    const singleApp=data.find(app=>app.appId===appId);
    const {image,title}=singleApp;
    return (
        <div>
            <img src={image} alt="" />
            <h1>{title}</h1>
        </div>
    );
};

export default Details;