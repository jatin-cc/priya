import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Priya from './components/Priya.jsx'
import Rupali from './components/Rupali.jsx'
import Jatin from './components/Jatin.jsx'

let router = createBrowserRouter(
  [
    {
      path: '/',
      element: <App />,
      children: [
        {
          index: true,
          element: <Home />
        },
        {
          path: 'about',
          element: <About />,
          children: [
            {
              path: 'priya',
              element: <Priya />
            },
            {
              path: 'rupali',
              element: <Rupali />
            },
            {
              path: 'jatin',
              element: <Jatin />
            }
          ]
        },
        {
          path: 'contact',
          element: <Contact />
        }
      ]

    }
  ]
)


// const router = createBrowserRouter([
//   {
//     path: '/',
//     element: <App />,
//     children: [
//       {
//         index: true,
//         element: <Home name={user.name} email={user.email} />,
//       },
//       {
//         path: 'about',
//         element: <About age={user.age} />,
//       },
//       {
//         path: 'contact',
//         element: <Contact />,
//       },
//     ],
//   },
// ])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
