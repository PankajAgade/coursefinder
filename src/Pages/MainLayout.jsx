import React from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import SideBar from '../components/SideBar/SideBar';

export default function MainLayout() {
    return (
        <div className='d-flex flex-column flex-grow-1 overflow-hidden vh-100'>
            <Header />
            <div className='d-flex flex-row flex-grow-1 overflow-hidden'>
                <SideBar />
                <div className='d-flex flex-column flex-grow-1'>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}