import {createBrowserRouter} from "react-router-dom";
import MainPage from "../pages/MainPage";

const router = createBrowserRouter([
    {
        path:"/",
        element:<MainPage />
    },
    {
        path:"*",
        element: <h1>404</h1>
    }

])

export default router