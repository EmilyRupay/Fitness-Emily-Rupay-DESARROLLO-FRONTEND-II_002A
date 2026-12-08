import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Inicio from './pages/Inicio';
import Entrenamientos from './pages/Entrenamientos';
import EntrenamientoDetalle from './pages/EntrenamientoDetalle';
import MiPlan from './pages/MiPlan';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="entrenamientos" element={<Entrenamientos />} />
        <Route path="entrenamientos/:id" element={<EntrenamientoDetalle />} />
        <Route path="mi-plan" element={<MiPlan />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
