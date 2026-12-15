import { use } from "react";

const studentPromise = new Promise((resolve) => {
  setTimeout(() => {
    resolve({
      name: "Narendra",
      course: "React JS"
    });
  }, 2000);
});

function Student() {
  const student = use(studentPromise);

  return (
    <div>
      <h2>Student Details</h2>
      <p>Name: {student.name}</p>
      <p>Course: {student.course}</p>
    </div>
  );
}

export default Student;
