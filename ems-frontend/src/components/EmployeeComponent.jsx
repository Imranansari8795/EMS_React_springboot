import React, { useEffect, useState } from "react";
import { createEmployee, getEmployee, updateEmployee } from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState(false);

  const navigator = useNavigate();
  const { id } = useParams();


  useEffect(() => {
    if (id) {
      getEmployee(id).then((response) => {

        setFirstName(response.data.firstName);
        setLastName(response.data.lastName);
        setEmail(response.data.email);

      }).catch((error) => {
        console.error(error);
      });
    }
  }, [id]);

  const submitHandler = (e) => {
    e.preventDefault();

    const employeeDetails = {
      firstName,
      lastName,
      email
    };
    // console.log(employeeDetails);

    if (id) {
      // update employee
      updateEmployee(id, employeeDetails).then((response) => {
        console.log(response.data);
        navigator("/employees");

      });
    } else {
      createEmployee(employeeDetails)
        .then((response) => {
          setSuccessMessage(true)
          setFirstName("");
          setLastName("");
          setEmail("");
          navigator("/employees");
        })
        .catch((error) => {
          console.log("Something went wrong", error);
          setSuccessMessage(false);
        });
    }

  };

  function pageTitle() {
    if (id) {
      return <h2 className="text-center mb-4">Update Employee</h2>
    } else {
      return <h1 className="text-center mb-4">Add Employee</h1>
    }
  }
  return (
    <div className="container mt-5">
      {pageTitle()}
      <div className="card p-4 mx-auto" style={{ maxWidth: "420px" }}>

        {
          successMessage && (
            <h3>Employee created successfully!!</h3>
          )
        }
        <form onSubmit={submitHandler}>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Employee First Name"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Employee Last Name"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              required
            />
          </div>

          <div className="mb-4">
            <input
              type="email"
              className="form-control"
              placeholder="Employee Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            Submit
          </button>

        </form>
      </div>
    </div>
  );
};

export default EmployeeComponent;
