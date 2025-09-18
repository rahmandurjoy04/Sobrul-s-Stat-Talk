import React from 'react';
import { Outlet } from 'react-router';
import Navbar from '../components/Shared/Navbar';

const RootLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet/>
        </div>
    );
};

export default RootLayout;