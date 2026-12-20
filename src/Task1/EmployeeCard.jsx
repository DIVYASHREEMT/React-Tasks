import React, { Component } from 'react';

export default class EmployeeCard extends Component {

    render() {
        const { employee, handleDelete, handleSalary } = this.props;

        return (
            <div>
                <h4>{employee.name}</h4>

                <p>ID: {employee.id}</p>
                <p>Department: {employee.department}</p>
                <p>Salary: ₹{employee.salary}</p>
                <p>Experience: {employee.experience} years</p>

                <p>
                    {employee.experience >= 5
                        ? "Senior Employee"
                        : "Junior Employee"}
                </p>

                <button onClick={() => handleDelete(employee.id)}>
                    Delete
                </button>

                <button onClick={() => handleSalary(employee.id)}>
                    Increase Salary
                </button>

                <hr />
            </div>
        );
    }
}