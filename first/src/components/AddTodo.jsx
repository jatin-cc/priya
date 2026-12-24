import React, { useRef } from 'react'

const AddTodo = () => {


    let titleInput = useRef()
    let dateInput = useRef()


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
        <div>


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
    )
}

export default AddTodo