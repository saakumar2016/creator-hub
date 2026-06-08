import { Routes, Route } from 'react-router-dom';
import Dashboard from '../pages/Dashboard';
import HookGenerator from '../pages/HookGenerator';
import CaptionGenerator from '../pages/CaptionGenerator';
import QRGenerator from '../pages/QRGenerator';
import ImageToPdf from '../pages/ImageToPdf';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/hook-generator" element={<HookGenerator />} />
      <Route path="/caption-generator" element={<CaptionGenerator />} />
      <Route path="/qr-generator" element={<QRGenerator />} />
      <Route path="/image-to-pdf" element={<ImageToPdf />} />
    </Routes>
  );
};

export default AppRoutes;