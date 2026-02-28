import React , {useEffect, useState} from 'react'

const useFetch=(url)=>{
    const [data,setData] = useState(null);
    const [loader,setLoader] = useState(true);
    const [error,setError] = useState(null);

    useEffect(()=>{
        setLoader(true);
        setError(null);

        const fetchData = async ()=>{
            try{
                const response = await fetch(url);
                const json = await response.json();
                setData(json);
            }catch(error){
                setError(error.message);
            }finally{
                setLoader(false);
            }
        };
        fetchData();
    },[url]);
return {data,loader,error};
}
export default useFetch;