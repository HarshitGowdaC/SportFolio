import { Routes, Route } from 'react-router-dom';
import { Container, Typography } from '@mui/material';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';

const Placeholder = ({ title }) => (
  <Container maxWidth="lg" sx={{ py: 5 }}>
    <Typography variant="h4">{title}</Typography>
  </Container>
);

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/discover" element={<Placeholder title="Talent Discovery & Search" />} />
        <Route path="/dashboard" element={<Placeholder title="Player Profile Dashboard" />} />
        <Route path="/shortlist" element={<Placeholder title="Scout Shortlist" />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </>
  );
}