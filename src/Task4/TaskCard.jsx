import React, { Component } from 'react';

export default class TaskCard extends Component {

    render() {

        const { task, handleComplete } = this.props;

        return (
            <div>

                <h5>{task.title}</h5>

                <p>ID: {task.id}</p>

                <p>Status: {task.status}</p>

                {task.status === "Pending" && (
                    <button onClick={() => handleComplete(task.id)}>
                        Mark Completed
                    </button>
                )}

                <hr />

            </div>
        );
    }
}