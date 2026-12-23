import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState.jsx';
import { Button } from '../components/ui/Button.jsx';

export function NotFoundPage() {
  return (
    <div className="py-16 animate-fade-in">
      <EmptyState
        icon={Compass}
        title="Page not found"
        description="The study workspace you're looking for doesn't exist or may have moved."
        action={
          <Link to="/">
            <Button icon={ArrowLeft}>Back to Overview</Button>
          </Link>
        }
      />
    </div>
  );
}
