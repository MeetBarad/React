function BuggyComponent() {
  throw new Error("Something went wrong!");

  return (
    <h2>Student Information</h2>
  );
}

export default BuggyComponent;
