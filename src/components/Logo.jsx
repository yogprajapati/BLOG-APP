import React from 'react';

function Logo({width = '100px'}) {
    return ( 
    <img src="../public/BLOG.jpg" width={width} className='rounded-lg' alt="Logo" ></img>
    );
}

export default Logo;