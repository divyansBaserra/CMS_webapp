import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login as authLogin } from '../storage/authSlice';
import { useDispatch } from 'react-redux'
import { Button, Input, Logo } from './index'
import authService from '../appwrite/auth';
import { useForm } from 'react-hook-form';
function Login() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { register, handleSubmit } = useForm();
    const [error, setError] = useState('');

    const login = async (data) => {
        setError('');

        try {
            const session = await authService.login(data);
            if (session) {
                const userData = await authService.getCurrentUser();
                if (userData) {
                    dispatch(authLogin(userData));   
                }
                navigate('/');
            }

        } catch (error) {
            setError(error.message);
        }
    }

    return (
        <div className=''>
            <div className=''>
                <div className=''>
                    <span className=''>
                        <Logo/>
                    </span>
                    
                </div>

                
                    <h2 className=''>Sign in to your account</h2>
                    <p className=''>
                        Don&apos;t have any account?&nbsp;
                        <Link 
                        to = '/Signup' 
                        className=""
                        >
                            SignUp 
                        </Link>
                    </p>
                
                {error && <p className=''>{error}</p>}

                <form onSubmit={handleSubmit(login)} className=''>
                    <div className=''>
                        <Input
                        label='Email '
                        type='email'
                        placeholder='Enter your email'
                        {...register('email',{
                            required : true,
                            Validate : {
                                matchPatern : (value) =>{
                                    / /.test(value) || "Email address must be valid address"
                                }
                            }
                        })}
                        />

                        <Input
                        label='Password '
                        type='password'
                        placeholder="Enter your password"
                        {...register('password',{
                            require:true,
                        })}
                        />

                        <Button
                        type='submit'
                        className=''>
                            Sign in
                        </Button>

                    </div>
                    
                </form>
            </div>
        </div>
    )
}

export default Login