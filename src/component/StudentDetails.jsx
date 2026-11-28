import React from "react";
import { useParams } from "react-router-dom";

const StudentDetails = () => {
  const { id } = useParams();

  const StudentDetail = [
    {
      SId: 1,
      StudentName: "Vetri",
      description: "Blockchain developer",
    },
    {
      SId: 2,
      StudentName: "Pavi",
      description: "Agentic AI developer",
    },
    {
      SId: 3,
      StudentName: "Dharshu",
      description: "Fashion Designer",
    },
  ];

  const student = StudentDetail.find(
    (item) => item.SId === Number(id)
  );

  return (
    <div>
      {student ? (
        <>
          <h1>Student Details of {id}</h1>
          <p>Student Name: {student.StudentName}</p>
          <p>Description: {student.description}</p>
        </>
      ) : (
        <p>Student not found!</p>
      )}
    </div>
  );
};

export default StudentDetails;