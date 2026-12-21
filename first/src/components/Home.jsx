import React, { useRef, useState } from 'react'

const Home = () => {
    let [todos, setTodos] = useState([

    ])
    let titleInput = useRef()
    let dateInput = useRef()



    const handleDelete = (id) => {
        let filteredTodos = todos.filter((value) => value.id !== id)
        console.log(filteredTodos)
        setTodos(filteredTodos)
    }

    const AddTodoHandler = (e) => {
        e.preventDefault()

        let obj = {
            id: Math.random() * 10000,
            name: titleInput.current.value,
            time: new Date().toLocaleTimeString(),
            completeBy: dateInput.current.value,


        }
        setTodos([...todos, obj])


    }

    return (
        <section className="todo-section">
            <div className="todo-header">
                <div>
                    <h1>My Todos</h1>
                    <p className="todo-subtitle">Keep track of your daily tasks and deadlines.</p>
                </div>
                <form onSubmit={(e) => AddTodoHandler(e)}>
                    <div>
                        <label htmlFor="">Title : </label>
                        <input ref={titleInput} type="text" />
                    </div>
                    <div>
                        <label htmlFor="">Complete By  : </label>
                        <input ref={dateInput} type="date" />
                    </div>
                    <div>
                        <button>Add Todo</button>
                    </div>
                </form>
            </div>

            {todos.length === 0 ? (
                <p className="todo-empty">No todos left. You are all caught up!</p>
            ) : (
                <ul className="todo-list">
                    {todos.map((todo, index) => (
                        <li key={todo.id} className="todo-card">
                            <span className="todo-index">{index + 1}</span>

                            <div className="todo-info">
                                <h2 className="todo-title">{todo.name}</h2>
                                <div className="todo-meta">
                                    <span>Created: {todo.time}</span>
                                    <span>Complete by: {todo.completeBy}</span>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="todo-delete-btn"
                                onClick={() => handleDelete(todo.id)}
                                aria-label={`Delete ${todo.name}`}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default Home