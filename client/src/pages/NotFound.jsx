
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4">
      <h1 className="text-5xl font-bold">404</h1>

      <p>Sorry, this page doesn't exist.</p>

      <Link to="/" className="text-orange-600 underline">
        Return Home
      </Link>
    </div>
  );
}

export default NotFound;
