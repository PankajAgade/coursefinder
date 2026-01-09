import React, { useState } from 'react';
import { Outlet } from 'react-router';
import Header from '../components/Header/Header';
import SideBar from '../components/SideBar/SideBar';

export default function MainLayout() {

    const [isMenuOpenFromHeader, setIsMenuOpenFromHeader] = useState(false);

    return (
        <div className='d-flex flex-column flex-grow-1 overflow-hidden vh-100'>
            <Header
                isMenuOpenFromHeader={isMenuOpenFromHeader}
                setIsMenuOpenFromHeader={setIsMenuOpenFromHeader}
            />
            <div className='d-flex flex-row flex-grow-1 overflow-hidden'>
                <SideBar
                    isMenuOpenFromHeader={isMenuOpenFromHeader}
                    setIsMenuOpenFromHeader={setIsMenuOpenFromHeader}
                />
                <div className='d-flex flex-column flex-grow-1 overflow-y-auto'>
                    <Outlet />
                </div>
            </div>
        </div>
    );
}