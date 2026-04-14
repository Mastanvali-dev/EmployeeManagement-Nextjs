"use client";

import { useEffect, useState } from "react";

export default function EmployeesPage(){
    const[employees,setEmployees]=useState([]);

    const[form,setForm]=useState({
        name:"",
        email:"",
        position:"",
        salary:""
    });

    const fetchEmployees=async()=>{
        const res=await fetch("/api/employees");
        const data=await res.json();
        setEmployees(data);
    };

    useEffect(()=>{
        fetchEmployees();
    },[]);

    const handleSubmit=async(e)=>{
        e.preventDefault();

        await fetch("/api/employees",{
            method:"POST",
            headers: {
                 "Content-Type": "application/json"
                 },
            body:JSON.stringify(form),
        });

        fetchEmployees();
    };

    


    return(
        <div>
            <h1>Employees</h1>

            <form onSubmit={handleSubmit}>
                <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})}/>
                <input placeholder="Email" onChange={(e)=>setForm({...form,email:e.target.value})}/>
                <input placeholder="Position" onChange={(e)=>setForm({...form,position:e.target.value})}/>
                <input placeholder="Salary" onChange={(e)=>setForm({...form,salary:e.target.value})}/>
                <button type="submit">Add Employee</button>
            </form>

            <ul>
                {employees.map((emp)=>(
                    <li key={emp._id}>
                        {emp.name} - {emp.email} - {emp.position} - ${emp.salary}
                    </li>
                ))}
            </ul>
        </div>
    )
}