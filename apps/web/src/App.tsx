import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { KeywordIntelligence } from './pages/KeywordIntelligence';
import { PageAnalyzer } from './pages/PageAnalyzer';
import { ContentAssistant } from './pages/ContentAssistant';
import { PredictiveAnalyzer } from './pages/PredictiveAnalyzer';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="keywords/:projectId" element={<KeywordIntelligence />} />
        <Route path="analyze/:projectId" element={<PageAnalyzer />} />
        <Route path="content/:projectId" element={<ContentAssistant />} />
        <Route path="predict/:projectId" element={<PredictiveAnalyzer />} />
      </Route>
    </Routes>
  );
}

export default App;

