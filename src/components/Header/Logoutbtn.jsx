import React from 'react';
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authslice';
import { Button } from "@material-tailwind/react";
import { useNavigate } from 'react-router-dom';

function LogOutBtn() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const LogoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout());  // <- Invoking the logout action here
            navigate('/');       // Navigate after successful logout
        }).catch(error => {
            console.log("Error during logout", error); // Optional error handling
        });
    };
    return (  
        <>
        <Button type='submit' onClick={LogoutHandler} ripple={true}>LogOut</Button>
        </>
    );
}

export default LogOutBtn;