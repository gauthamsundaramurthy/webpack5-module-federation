import React, { Suspense } from 'react';
import userDetails from '../data.json'; // no loaders required in webpack 5
import webpackImage from '../webpack-benefits.jpg';
import reactImage from '../react.jpg?inline';

const RemoteButton = React.lazy(() => import('remoteApp/Button'));
const Input = React.lazy(() => import('remoteApp/Input'));

export default function Home () {
    return (
        <div className='page'>
            <h1> Host App </h1>
            <h2> Admin {userDetails.userName} </h2>
            <div>
                <img src={webpackImage} alt="webpack-benefits" />
                <img src={reactImage} alt="webpack-benefits" />
            </div>
            <Suspense fallback={<div>Loading remote...</div>}>
                <RemoteButton backgroundColor="blue"/>
                <Input />
            </Suspense>
        </div>
    )
}
