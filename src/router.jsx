import {createBrowserRouter} from 'react-router-dom'
import SignUp from './components/SignUp'
import Signin from './components/SignIn'
import Dashboard from './components/Dashboard'
import App from './App'
import PrivateRoute from './components/PrivateRoute'

export const router = createBrowserRouter(
    [
        {path:'/', element:<App />},
        {path:'/signup', element:<SignUp />},
        {path:'/signin', element:<Signin />},
        {path:'/dashboard', element:<PrivateRoute>
            <Dashboard />{" "}
            </PrivateRoute>}
    ]
)