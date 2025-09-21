import React from 'react';
import logo from '../../public/logo.png'

const Logo = () => {
    return (
        <div className='w-full md:w-8/12'>
            <img src={logo} alt="Sobrul's Stat Talk" />
        </div>
    );
};

export default Logo;