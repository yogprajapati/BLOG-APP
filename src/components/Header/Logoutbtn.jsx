import React from 'react';
import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authslice';
import { Button } from "@material-tailwind/react";

function LogOutBtn() {
    const dispatch = useDispatch()
    const LogoutHandler = () => {
        authService.logout().then(() => {dispatch(logout)})
    }
    return (  
        <>
        <Button type='submit' onSubmit={LogoutHandler} ripple={true}>LogOut</Button>
        </>
    );
}

export default LogOutBtn;