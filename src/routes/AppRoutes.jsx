import { BrowserRouter,Route,Routes } from "react-router-dom";
import LoginPage from "../pages/loginPage";
import DashboardPage from "../pages/DashboardPage";

export const AppRoutes = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/" element={<LoginPage/>}/>
        <Route path="/dashboard" element={<DashboardPage/>}/>
    </Routes>
    </BrowserRouter>
  )
}

