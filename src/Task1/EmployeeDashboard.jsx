import React, { Component } from 'react';
import EmployeeCard from './EmployeeCard';

export default class EmployeeDashboard extends Component {

    constructor(props) {
        super(props);

        this.state = {
            employees: [
                { id: 101, name: "Rahul", department: "IT", salary: 50000, experience: 3 },
                { id: 102, name: "Priya", department: "HR", salary: 60000, experience: 5 },
                { id: 103, name: "Amit", department: "Finance", salary: 45000, experience: 2 },
                { id: 104, name: "Sneha", department: "IT", salary: 75000, experience: 6 }
            ]
        };
    }

    handleDelete = (id) => {
        this.setState((prevState) => ({
            employees: prevState.employees.filter(
                employee => employee.id !== id
            )
        }));
    };


    handleSalary = (id) => {
        this.setState((prevState) => ({
            employees: prevState.employees.map(employee =>
                employee.id === id
                    ? { ...employee, salary: employee.salary + 5000 }
                    : employee
            )
        }));
    };

    render() {

        const { employees } = this.state;

        return (
            <div>

                <h2>Employee Management Dashboard</h2>

                <h4>Total Employees: {employees.length}</h4>

                {employees.length > 0 ? (

                    employees.map(employee => (
                        <EmployeeCard
                            key={employee.id}
                            employee={employee}
                            handleDelete={this.handleDelete}
                            handleSalary={this.handleSalary}
                        />
                    ))

                ) : (

                    <p>No Employees Available</p>

                )}

            </div>
        );
    }
}