import React, { useEffect, useRef } from 'react'

const UseRef = () => {
    let demo = useRef()



    return (
        <div>
            <h1 ref={demo}>UseRef</h1>
        </div>
    )
}

export default UseRef