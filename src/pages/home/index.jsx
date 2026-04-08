import { useQuery } from '@tanstack/react-query'
import React from 'react'
import { QueryKeys } from '../../constants/QueryKeys'
import { getApi } from '../../http/api'


const HomePage = () => {
    const {data,isLoading,isError,error}= useQuery(
    {   queryKey:[QueryKeys.dbs],
       queryFn:()=>getApi('/dbs?populate=img')
    })
console.log(data)

    if(isLoading){
        return <div>Loading...</div>
    }
    if(isError){
        return <div>Error:{error.message}</div>
    }

    return (
        <div className='container mx-auto'>
            <div className='grid grid-cols-12 gap-4'>
                <div className='col-span-3 bg-gray-300'>
                    <div>Filter</div>
                </div>
                <div className='col-span-9'>
                    <div className='grid grid-cols-3 gap-4'>
                        {data?.data.map((db)=>(
                            <div key={db.id} className='bg-gray-100 p-4'>
                                <div className='text-[20px]'>{db.name}</div>
                                <img className='w-full h-[300px] object-cover' src={`http://localhost:1337${db.img?.url}`} alt={db.name}/>

                                <p className='bg-black text-white text-[10px] '>{db.createdAt}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default HomePage
