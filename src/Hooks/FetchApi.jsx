import React ,{useState,useEffect} from 'react'

const FetchApi = () => {
    const [users,setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users").then((res)=>res.json()).then((data)=>setUsers(data).catch((err)=>console.log(err)))
    },[])
  return (
    <div>{users.map((user,index)=>
    <div key={user.id}>
        <h1>Name:{user.name}</h1>
        <h2>UserName:{user.username}</h2>
        </div>)}</div>
  )
}

export default FetchApi