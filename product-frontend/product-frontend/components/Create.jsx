import React from 'react'
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import WithAuth from '../HOC/WithAuth';

const Create = () => {
    const nav = useNavigate()
    const registerValidation = yup
        .object()
        .shape({
            productName: yup.string().required(),
            price: yup.string().required(),
            description: yup.string().required(),
            category: yup.string().required(),
            productImage: yup.mixed().required().test((value) => value && value[0]?.size <= 20 * 1024 * 1024).test((value) => value && ['image/jpeg', 'image/png', 'image/jpg'].includes(value[0]?.type))
        })
        
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: yupResolver(registerValidation),
    });

    const handleRegister = async (data) => {
        const formData = new FormData()
        formData.append('productName', data.productName)
        formData.append('price', data.price)
        formData.append('description', data.description)
        formData.append('category', data.category)
        formData.append('productImage', data.productImage[0])
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.post(`http://localhost:5000/api/create`, formData, {
            headers: {
                "Authorization": `Bearer ${token}`,
                "Content-Type": `multipart/form-data`,
            },
        })
        
        if (res?.data?.success == true) {
            Swal.fire({
                title: "Create product Data",
                text: res?.data?.message,
                icon: "success"
            })
            nav("/view")
            getData()
        }
        else {
            Swal.fire({
                title: "Create product Data",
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
                        <h1 className='text-danger text-center mt-5 mb-3'>Create product Data</h1>
                        <form onSubmit={handleSubmit(handleRegister)}>
                            <input type="text" {...register(`productName`)} placeholder='Enter product Name' className='form-control mb-3' />
                            {errors?.productName && <p>{errors?.productName?.message}</p>}
                            <input type="text" {...register(`price`)} placeholder='Enter product phone' className='form-control mb-3' />
                            {errors?.price && <p>{errors?.price?.message}</p>}
                            <input type="text" {...register(`description`)} placeholder='Enter product description' className='form-control mb-3' />
                            {errors?.description && <p>{errors?.description?.message}</p>}
                            <input type="text" {...register(`category`)} placeholder='Enter product category' className='form-control mb-3' />
                            {errors?.category && <p>{errors?.category?.message}</p>}
                            <input type="file" {...register(`productImage`)} className='form-control mb-3' />
                            {errors?.productImage && <p>{errors?.productImage?.message}</p>}
                            <input type="submit" value={"Create"} className='form-control mb-3 btn btn-danger' />
                        </form>
                    </div>
                    <div className="col-sm-4"></div>
                </div>
            </div>
        </>
    )
}

export default WithAuth(Create)