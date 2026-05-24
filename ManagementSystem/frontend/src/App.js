import React, { useEffect, useState } from "react";

function App() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");

    // FETCH TASKS

    const fetchTasks = async () => {

        const response = await fetch("http://127.0.0.1:8000/api/tasks/");
        const data = await response.json();

        setTasks(data);
    };

    // LOAD TASKS

    useEffect(() => {
        fetchTasks();
    }, []);

    // ADD TASK

    const addTask = async () => {

        if(title.trim() === ""){
            return;
        }

        await fetch("http://127.0.0.1:8000/api/tasks/", {

            method: "POST",

            headers: {
                "Content-Type": "application/json",
            },

            body: JSON.stringify({
                title: title,
                is_completed: false,
            }),
        });

        setTitle("");

        fetchTasks();
    };

    return (

        <div style={styles.container}>

            <div style={styles.card}>

                <h1 style={styles.title}>Task Manager</h1>

                <div style={styles.inputContainer}>

                    <input
                        type="text"
                        placeholder="Enter task..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        style={styles.input}
                    />

                    <button onClick={addTask} style={styles.button}>
                        Add
                    </button>

                </div>

                <ul style={styles.list}>

                    {tasks.map((task) => (

                        <li key={task.id} style={styles.task}>

                            {task.title}

                        </li>

                    ))}

                </ul>

            </div>

        </div>
    );
}

const styles = {

    container: {
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f0f0f, #2a003f)",
        fontFamily: "Arial",
    },

    card: {
        width: "420px",
        padding: "30px",
        borderRadius: "20px",
        background: "rgba(20,20,20,0.85)",
        boxShadow: "0 0 25px rgba(138,43,226,0.5)",
    },

    title: {
        color: "#d8b4fe",
        textAlign: "center",
        marginBottom: "25px",
    },

    inputContainer: {
        display: "flex",
        gap: "10px",
    },

    input: {
        flex: 1,
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #9333ea",
        background: "#111",
        color: "white",
    },

    button: {
        padding: "12px 20px",
        border: "none",
        borderRadius: "10px",
        background: "#9333ea",
        color: "white",
        cursor: "pointer",
    },

    list: {
        listStyle: "none",
        padding: 0,
        marginTop: "20px",
    },

    task: {
        background: "#1f1f1f",
        padding: "12px",
        borderRadius: "10px",
        marginBottom: "10px",
        color: "#eee",
        borderLeft: "4px solid #9333ea",
    },
};

export default App;