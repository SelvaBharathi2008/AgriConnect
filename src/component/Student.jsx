import React from 'react'
import { Outlet,useNavigate } from 'react-router-dom'
const Student = () => {
    const navigate=useNavigate();

    const StudentList=[
        {SId:1,StudentName:"Vetri"},
        {SId:2,StudentName:"Pavi"},
        {SId:3,StudentName:"Dharshu"},
    ];
    const handleClick=(id)=>{
        navigate(`/student/${id}`);
    };
  return (
    <div>
        <h2>Student List</h2>
        {StudentList.map((student)=>(
        <button key={student.SId} onClick={()=>handleClick(student.SId)}>{student.StudentName}</button>
    ))}
    <Outlet/>
    </div>
  )
}

export default Student