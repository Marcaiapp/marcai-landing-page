import { BrowserRouter as Router, Routes, Route } from "react-router"

// Pages
import Home from "./pages/Home"
import Contact from "./pages/Contact"
import Pricing from "./pages/Pricing"
import Cliente from "./pages/Cliente"
import Profissional from "./pages/Profissional"
import PublicLayout from "./layout/PublicLayout"

export default function App() {
    return (
        <Router>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route index element={<Home />} />
                    <Route path="cliente" element={<Cliente />} />
                    <Route path="profissional" element={<Profissional />} />
                    <Route path="contato" element={<Contact />} />
                    <Route path="valores" element={<Pricing />} />
                </Route>
            </Routes>
        </Router>
    )
}
