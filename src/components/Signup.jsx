import React, { useState } from 'react';
import {Link,useNavigate} from 'react-router-dom'
import {login as authLogin} from '../store/authslice'
import {Input,Button,Logo} from './index'
import {useDispatch} from 'react-redux'
import authService from '../appwrite/auth';
import {useForm} from 'react-hook-form'

function Signup() {
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const {register,handleSubmit} = useForm()
    const [error,setError] = useState("")

    

    return ( <>
    
    </> );
}

export default Signup;