import React, { useState } from 'react'

const Home = ({ name, email }) => {
    let [theme, setTheme] = useState(true)




    let changeTheme = () => {
        setTheme(!theme)
    }
    return (
        <div className={theme ? 'light' : 'dark'}>
            <h1>Hello {name} {email} </h1>
            <button onClick={changeTheme}>CLick</button>
        </div>
    )
}

export default Home