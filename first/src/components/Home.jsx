import React, { useState } from 'react'

const Home = () => {
    let [theme, setTheme] = useState(true)




    let changeTheme = () => {
        setTheme(!theme)
    }
    return (
        <div className={theme ? 'light' : 'dark'}>
            <h1>Hello World</h1>
            <button onClick={changeTheme}>CLick</button>
        </div>
    )
}

export default Home