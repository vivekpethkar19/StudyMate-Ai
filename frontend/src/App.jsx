import { Routes, Route } from 'react-router-dom';
import { AppLayout } from './layouts/AppLayout.jsx';
import { OverviewPage } from './pages/OverviewPage.jsx';
import { SummarizerPage } from './pages/SummarizerPage.jsx';
import { QuizGeneratorPage } from './pages/QuizGeneratorPage.jsx';
import { AnswerImproverPage } from './pages/AnswerImproverPage.jsx';
import { ConceptExplainerPage } from './pages/ConceptExplainerPage.jsx';
import { SettingsPage } from './pages/SettingsPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<OverviewPage />} />
        <Route path="/summarizer" element={<SummarizerPage />} />
        <Route path="/quiz" element={<QuizGeneratorPage />} />
        <Route path="/answer-improver" element={<AnswerImproverPage />} />
        <Route path="/explainer" element={<ConceptExplainerPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
