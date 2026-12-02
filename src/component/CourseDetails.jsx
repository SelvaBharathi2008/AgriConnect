import React from "react";
import { useParams } from "react-router-dom";

const CourseDetails = () => {
  const { id } = useParams();

  const CourseDetail = [
    {
      CId: 1,
      CourseName: "Java Script",
      description: "Programming Language",
    },
    {
      CId: 2,
      CourseName: "MERN",
      description: "Full Stack",
    },
    {
      CId: 3,
      CourseName: "Java",
      description: "Programming Language",
    },
  ];

  const course = CourseDetail.find(
    (item) => item.CId === Number(id)
  );

  return (
    <div>
      {course ? (
        <>
          <h1>Course Details of {id}</h1>
          <p>CourseName: {course.CourseName}</p>
          <p>Description: {course.description}</p>
        </>
      ) : (
        <p>Course not found!</p>
      )}
    </div>
  );
};

export default CourseDetails;