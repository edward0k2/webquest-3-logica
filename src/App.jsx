import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import Roteiro from '@/pages/Roteiro';
import Slides from '@/pages/Slides';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/roteiro" element={<Roteiro />} />
          <Route path="/slides" element={<Slides />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
