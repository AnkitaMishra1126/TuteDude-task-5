import React from "react";
import useFetch from "../hook/useFetch";
const ProductCard = () => {
    const { data, loader, error } = useFetch(
        " https://api.escuelajs.co/api/v1/products" ,
        {method: "GET"}
    );
    if(loader)return<div class="h-screen flex items-center justify-center">
                    <div class="animate-spin rounded-full h-10 w-10 border-t-4 border-b-4 border-green-300">
                    </div>
                       <span class="pl-2 text-2xl">Loading...</span>
                    </div>
    if(error)return<div className="text-2xl h-screen flex items-center justify-center">Error: {error}</div>
    return (
        <div className=" bg-gray-900 text-white">
            <header className='p-2 text-center bg-gray-900 text-white sticky top-0'>
              <h1 className='text-3xl pt-2 pb-2 font-bold'>Photos</h1>
            </header>
            <div className="grid grid-cols-4 gap-4 px-10 pt-4">
                {data && data.map((product) => (
                    <div className="border border-white p-2 " key={product.id}>
                        <div className="flex justify-center">
                            <img className="w-64 h-64"
                            src={product.images[0]} alt={product.title} />
                        </div>
                       <div className="text-center capitalize text-lg"> <h2>{product.title}</h2>
                        <p className="text-s">${product.price}</p></div>
                    </div>
                ))}
            </div>
        </div>
    );
}
export default ProductCard;