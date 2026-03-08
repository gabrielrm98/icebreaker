import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Terms from './pages/Terms';
import Privacy from './pages/Privacy';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import Generator from './pages/Generator';
import Store from './pages/Store';
import { AuthProvider } from './contexts/AuthContext';
import { PrivateRoute } from './components/PrivateRoute';

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/cadastro" element={<Register />} />
                    <Route
                        path="/app"
                        element={
                            <PrivateRoute>
                                <Generator />
                            </PrivateRoute>
                        }
                    />
                    <Route
                        path="/loja"
                        element={
                            <PrivateRoute>
                                <Store />
                            </PrivateRoute>
                        }
                    />
                    <Route path="/termos" element={<Terms />} />
                    <Route path="/privacidade" element={<Privacy />} />
                    <Route path="/contato" element={<Contact />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}

export default App;
