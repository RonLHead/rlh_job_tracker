import { JobTracker } from './components/JobTracker';
import { applications } from './fixtures';

export default function App() {
  return (
    <main className="min-h-screen bg-slate-50">
      <JobTracker initialApplications={applications} />
    </main>
  );
}
