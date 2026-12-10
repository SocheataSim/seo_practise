//email. password
'use client'
import React from 'react'
import { useForm } from 'react-hook-form';

type LoginRequestType = {
        username:  string,
        password: string
    }
export default function LoginFormComponent() {

    //3 props: register(retrieve value from user input),
    // handleSubmit(logic that use for handle data that receive from typing input), 
    // formState (handle on error in the form)
    //1. initialize object of useForm
    const {
        register,
        handleSubmit,
        formState: {errors},
        resetField
    } = useForm({
        defaultValues:{
            username: '',
            password: ''
        }
    });
    //2. function to handle submit login

    const handleLogin = async(userRequest:LoginRequestType) => {
        
        //fetch 2 times, first time in server first
        try{
            const response = await fetch('api/auth/login',{
            method: 'POST',
            body: JSON.stringify(userRequest),
            headers: { 'Content-Type': 'application/json'}
            });
            const data = await response.json();
            console.log(`===> After Login: `,data)
        }catch (err){
            console.log(err)
        }
    }

  return (
    <form onSubmit={handleSubmit(handleLogin)}>
        {/* Email */}
        <label htmlFor="email">Username</label>
        <input type="text" className='border' 
        { ...register('username')}/>
        {errors.username && <p role="alert">{errors.username.message}</p>}
        <br />
        {/* Password */}
        <label htmlFor="pwd" >Password</label>
        <input type="password" className='border' 
        { ...register('password')}/>
        {errors.password && <p role="alert">{errors.password.message}</p>}
        <br />
        {/* btn submit */}
        <button type='submit' className='border bg-amber-100'>Submit</button>
    </form>
  )
}
