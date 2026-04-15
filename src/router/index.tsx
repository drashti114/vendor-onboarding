import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from '../App'
import { routes } from '../routes/routeConfig'

// Create router
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: routes
  }
])

// Router provider component
export const AppRouter = () => {
  return <RouterProvider router={router} />
}

export default router
