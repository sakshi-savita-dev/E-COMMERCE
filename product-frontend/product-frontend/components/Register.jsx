import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import WithoutAuth from '../HOC/WithoutAuth';

const Register = () => {
    const nav = useNavigate()
    const registerValidation = yup
        .object()
        .shape({
            name: yup.string().required(),
            email: yup.string().required().email(),
            password: yup.string().required(),
        })

    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(registerValidation),
    });

    const handleRegister = async (data) => {
        const res = await axios.post(`http://localhost:5000/api/register`, data)
        if (res?.data?.success == true) {
            Swal.fire({
                title: "Registration",
                text: res?.data?.message,
                icon: "success"
            })
            nav("/")
        }
        else {
            Swal.fire({
                title: "Registration",
                text: res?.data?.message,
                icon: "error"
            })
        }
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-4"></div>
                    <div className="col-sm-4">
                        <h1 className='text-danger text-center mt-5 mb-3'>Registration</h1>
                        <form onSubmit={handleSubmit(handleRegister)}>
                            <input type="text" {...register(`name`)} placeholder='Enter Name' className='form-control mb-3' />
                            {errors?.name && <p>{errors?.name?.message}</p>}
                            <input type="email" {...register(`email`)} placeholder='Enter email' className='form-control mb-3' />
                            {errors?.email && <p>{errors?.email?.message}</p>}
                            <input type="password" {...register(`password`)} placeholder='Enter Password' className='form-control mb-3' />
                            {errors?.password && <p>{errors?.password?.message}</p>}
                            <input type="submit" value={"Register"} className='form-control mb-3 btn btn-danger' />
                        </form>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
            </div>
        </>
    )
}

export default WithoutAuth(Register)