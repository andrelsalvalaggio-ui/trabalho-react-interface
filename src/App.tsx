import { lazy, Suspense } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PaginaInicial from "./pages/Inicio/page";

const Login = lazy(() => import("./pages/Login/page"));
const Produto = lazy(() => import("./pages/Produto/page"));
const Vender = lazy(() => import("./pages/Vender/page"));
const Pesquisa = lazy(() => import("./pages/Pesquisa/page"));
const Carrinho = lazy(() => import("./pages/Carrinho/page"));
const MeusAnuncios = lazy(() => import("./pages/MeusAnuncios/page"));

function App() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div
            className="flex min-h-screen items-center justify-center"
            role="status"
          >
            Carregando página...
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<PaginaInicial />} />
          <Route path="/login" element={<Login />} />
          <Route path="/inicio" element={<Navigate to="/" replace />} />
          <Route path="/produto" element={<Produto />} />
          <Route path="/vender" element={<Vender />} />
          <Route path="/pesquisa" element={<Pesquisa />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/meus-anuncios" element={<MeusAnuncios />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
