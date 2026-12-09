import { BrowserRouter, Routes, Route } from "react-router"
import Landing from "../ui/Landing-page";

const AppRouter = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Landing />} />
            </Routes>
        </BrowserRouter>
    )
}

export default AppRouter