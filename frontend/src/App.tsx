
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { HomePage } from './pages/HomePage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { RaftingPage } from './pages/RaftingPage';
import { TrailsPage } from './pages/TrailsPage';
import { SafetyPage } from './pages/SafetyPage';
import { ContactPage } from './pages/ContactPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<HomePage />} />
          <Route path="atividades" element={<ActivitiesPage />} />
          <Route path="atividades/rafting" element={<RaftingPage />} />
          <Route path="atividades/trilhas-e-montanhismo" element={<TrailsPage />} />
          <Route path="seguranca" element={<SafetyPage />} />
          <Route path="contato" element={<ContactPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
