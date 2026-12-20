
import React, { Component } from 'react';

export default class StudentDashboard extends Component {

    constructor(props) {
        super(props);

        this.state = {
            students: [
                { id: 1, name: "Rahul", marks: 85 },
                { id: 2, name: "Priya", marks: 35 },
                { id: 3, name: "Amit", marks: 72 },
                { id: 4, name: "Sneha", marks: 28 },
                { id: 5, name: "Kiran", marks: 91 }
            ],
            showToppers: false
        };
    }

    //dlt students
    handleDelete = (id) => {
        this.setState((prevState) => ({
            students: prevState.students.filter(
                student => student.id !== id
            )
        }));
    };

    //display toppers
    handleToppers = () => {
        this.setState({
            showToppers: !this.state.showToppers
        });
    };

    render() {

        const { students, showToppers } = this.state;

        //filter toppers
        const filteredStudents = showToppers
            ? students.filter(student => student.marks >= 80)
            : students;


            
        const total = students.length;

        const passed = students.filter(
            student => student.marks >= 40
        ).length;

        const failed = students.filter(
            student => student.marks < 40
        ).length;

        const average = total > 0
            ? (students.reduce((sum, student) =>
                sum + student.marks, 0) / total).toFixed(2)
            : 0;

        return (
            <div className="container mt-4">

                <h2>Student Result Management System</h2>

                <hr />

                <h5>Total Students: {total}</h5>
                <h5>Passed Students: {passed}</h5>
                <h5>Failed Students: {failed}</h5>
                <h5>Average Marks: {average}</h5>

                <hr />

                <button
                    className="btn btn-primary mb-3"
                    onClick={this.handleToppers}
                >
                    {showToppers ? "Show All Students" : "Show Toppers"}
                </button>

                <table className="table table-bordered">

                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Marks</th>
                            <th>Result</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>

                        {filteredStudents.map(student => (

                            <tr key={student.id}>
                                <td>{student.id}</td>
                                <td>{student.name}</td>
                                <td>{student.marks}</td>

                                <td>
                                    {student.marks >= 40 ? (
                                        <span className="badge bg-success">
                                            Pass
                                        </span>
                                    ) : (
                                        <span className="badge bg-danger">
                                            Fail
                                        </span>
                                    )}
                                </td>

                                <td>
                                    <button
                                        className="btn btn-danger btn-sm"
                                        onClick={() => this.handleDelete(student.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>
        );
    }
}
