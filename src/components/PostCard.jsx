import React, { useState } from 'react';
import databaseService from '../appwrite/config'
import {Link} from 'react-router-dom'

function PostCard({
    $id,title,featuredImage
})
{
    // console.log(featuredImage);
    
    return (  
        <>
        <Link to={`/post/${$id}`}>
        <div className='w-full rounded-xl bg-gray-100 p-4'>
            <div className="w-full justify-center mb-4" >
            <img src={databaseService.getFilePreview(featuredImage)} className='rounded-xl' alt="POST"/>
            </div>
            <h2 className='text-2xl font-bold'>{title}</h2>
        </div>
        </Link>
        </>
    );
}

export default PostCard;