import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Entrar } from '@/pages/entrar/Entrar'
import { StyleGuide } from '@/pages/StyleGuide'
import { routesV1 } from '@/versions/v1-topo/routes'

/** Sistema ANA — Versão A (Navegação no topo). */
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route index element={<Navigate to="/entrar" replace />} />
        <Route path="entrar" element={<Entrar />} />
        <Route path="estilo" element={<StyleGuide />} />
        {routesV1}
      </Routes>
    </BrowserRouter>
  )
}
