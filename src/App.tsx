import { Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './routes/Dashboard';
import { Learn } from './routes/Learn';
import { TopicRunner } from './routes/TopicRunner';
import { Practice } from './routes/Practice';
import { Mock } from './routes/Mock';
import { MockRun } from './routes/MockRun';
import { MockResultPage } from './routes/MockResult';
import { Signs } from './routes/Signs';
import { Hazard } from './routes/Hazard';
import { HazardPlay } from './routes/HazardPlay';
import { Progress } from './routes/Progress';
import { Settings } from './routes/Settings';
import { More } from './routes/More';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/learn" element={<Learn />} />
        <Route path="/learn/:topicId" element={<TopicRunner />} />
        <Route path="/practice" element={<Practice />} />
        <Route path="/mock" element={<Mock />} />
        <Route path="/mock/run" element={<MockRun />} />
        <Route path="/mock/result/:id" element={<MockResultPage />} />
        <Route path="/signs" element={<Signs />} />
        <Route path="/hazard" element={<Hazard />} />
        <Route path="/hazard/:id" element={<HazardPlay />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/more" element={<More />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
