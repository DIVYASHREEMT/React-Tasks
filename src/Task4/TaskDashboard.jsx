import React, { Component } from 'react';
import TaskCard from './TaskCard';

export default class TaskDashboard extends Component {

    constructor(props) {
        super(props);

        this.state = {
            tasks: [
                { id: 1, title: "Develop Login Page", status: "Pending" },
                { id: 2, title: "Create Dashboard", status: "Completed" },
                { id: 3, title: "Implement Navbar", status: "Pending" },
                { id: 4, title: "Design Footer", status: "Completed" }
            ],
            filter: "Pending" // initially showing only pending tasks
        };
    }

    //mark task as completed
    handleComplete = (id) => {
        this.setState((prevState) => ({
            tasks: prevState.tasks.map((task) =>
                task.id === id
                    ? { ...task, status: "Completed" }
                    : task
            )
        }));
    };

    // filter tasks
    handleFilter = (status) => {
        this.setState({
            filter: status
        });
    };

    render() {

        const { tasks, filter } = this.state;

        //get filtered tasks
        const filteredTasks = tasks.filter((task) =>
            filter === "All" || task.status === filter
        );

        return (
            <div>
                <h2>Task Management Dashboard</h2>
                <p>Total Tasks: {tasks.length}</p>

                <p>
                    Pending Tasks: {
                        tasks.filter(t => t.status === "Pending").length
                    }
                </p>

                <p>
                    Completed Tasks: {
                        tasks.filter(t => t.status === "Completed").length
                    }
                </p>

                <hr />

    
                <button onClick={() => this.handleFilter("All")}>
                    All
                </button>

                <button onClick={() => this.handleFilter("Pending")}>
                    Pending
                </button>

                <button onClick={() => this.handleFilter("Completed")}>
                    Completed
                </button>

                <hr />

              

                {filteredTasks.length > 0 ? (

                    filteredTasks.map((task) => (
                        <TaskCard
                            key={task.id}
                            task={task}
                            handleComplete={this.handleComplete}
                        />
                    ))

                ) : (

                    <p>No Tasks Available</p>

                )}

            </div>
        );
    }
}