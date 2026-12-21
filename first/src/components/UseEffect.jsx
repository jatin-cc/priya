import React, { useEffect, useRef, useState } from 'react'

const UseRef = () => {
    let [count, setCount] = useState(0)
    let [add, setAdd] = useState(0)
    let demo = useRef()

    useEffect(() => {
        console.log(demo.current.innerHTML)
    }, [add])

    return (
        <div>
            <h1 ref={demo}>UseRef {count}</h1>
            <h2>Data : {add}</h2>
            <button onClick={() => setCount(count + 1)}>change</button>
            <button onClick={() => setAdd(add + 1)}>Add Data</button>

        </div>
    )
}

export default UseRef