import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Swal from 'sweetalert2'
import WithAuth from '../HOC/WithAuth'
const View = () => {
    const nav=useNavigate();
    const [data, setData] = useState([])
    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.get(`http://localhost:5000/api/get`, {
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        })
        setData(res?.data?.data)
    }

    const handleDelete = async (_id) => {
        const token = JSON.parse(localStorage.getItem("token"))
        const res = await axios.delete(`http://localhost:5000/api/delete/${_id}`, {
            headers: {
                "Authorization": `Bearer ${token}`,
            }
        })
        if (res?.data?.success == true) {
            Swal.fire({
                title: "Product Data",
                text: res?.data?.message,
                icon: "success"
            })
            getData()
        }
        else{
            Swal.fire({
                title: "Product Data",
                text: res?.data?.message,
                icon: "error"
            })
        }
    }

    const handleUpdate=(_id)=>{
        nav(`/update/${_id}`)
    }
    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-sm-1"></div>
                    <div className="col-sm-10">
                        <h1 className='text-center text-danger mt-2 mb-3'>Product Data</h1>
                        <table className='table'>
                            <thead className='table-dark'>
                                <tr>
                                    <th>Sr. No.</th>
                                    <th>Product _Id</th>
                                    <th>Product Name</th>
                                    <th>Price</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Product Image</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {data?.map((item, index) => {
                                    return (<>
                                        <tr>
                                            <td>{index + 1}</td>
                                            <td>{item?._id}</td>
                                            <td>{item?.productName}</td>
                                            <td>{item?.price}</td>
                                            <td>{item?.description}</td>
                                            <td>{item?.category}</td>
                                            <td>
                                                <img src={`http://localhost:5000/file/${item?.productImage}`} alt="profile not found" height={50} width={50} />
                                            </td>
                                            <td>
                                                <button className='btn btn-warning me-1' onClick={()=>{handleUpdate(item?._id, item?.productName, item?.price, item?.description,item?.category , item?.productImage)}}>Edit</button>
                                                <button className='btn btn-danger' onClick={()=>{handleDelete(item?._id)}}>Del</button>
                                            </td>
                                        </tr>
                                    </>)
                                })}
                            </tbody>
                        </table>
                    </div>
                    <div className="col-sm-1"></div>
                </div>
            </div>
        </>
    )
}

export default WithAuth(View)