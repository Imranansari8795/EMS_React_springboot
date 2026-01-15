
import React, { useEffect, useState } from 'react'
import { deleteEmployee, listEmployees } from '../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

function ListEmployeeComponent() {


    const navigate = useNavigate();
    const [employees, setEmployees] = useState([]);

    useEffect(() => {
        listOfAllEmployees();
    }, [])

    function listOfAllEmployees() {
        listEmployees().then((Response) => {
            setEmployees(Response.data);
        }).catch((error) => {
            console.log(error);
        })
    }
    function addNewEmployee() {
        navigate('/add-employee');
    }

    function updateEmployee(id){
        navigate(`/edit-employee/${id}`);
    }

    function removeEmployee(id){
        // console.log(id);
        deleteEmployee(id).then((response) =>{
            listOfAllEmployees();
            console.log(response.data);
            
        }).catch((error) =>{
            console.log(error);
            
        });
    }
    return (
        <div className='container'>
            <h2 className='text-center'>List of Employees</h2>
            <button className='btn btn-primary mb-2' onClick={addNewEmployee}>Add Employee</button>
            <div className="table-responsive" style={{ maxHeight: "400px", overflowY: "auto" }}>
                <table className="table table-striped table-bordered">
                    <thead className="table-dark sticky-top">
                        <tr>
                            <th>Employee Id</th>
                            <th>Employee First Name</th>
                            <th>Employee Last Name</th>
                            <th>Employee Email Id</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {employees.map(employee => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>
                                <td>
                                    <button className='btn btn-info' onClick={() => updateEmployee(employee.id)}>Update</button>
                                    <button className='btn btn-danger' onClick={() => removeEmployee(employee.id)} style={{marginLeft: "15px"}}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    )
}

export default ListEmployeeComponent
