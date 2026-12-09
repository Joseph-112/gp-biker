import { BrowserRouter, Routes, Route } from "react-router"
import Landing from "../ui/Landing-page";
import Login from "../ui/Login";
import SignUp from "../ui/Sign-Up";
import InfoMotociceta from "../ui/Bike-info";
import Hero from "../ui/Hero";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/login" element={<Login />} />
                <Route path="/info-motociceta" element={<InfoMotociceta />} />
                <Route path="/hero" element={<Hero />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter