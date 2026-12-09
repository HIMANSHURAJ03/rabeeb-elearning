import { Compass } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { ThemeToggle } from './ThemeToggle';

export function Navbar() {
  const { pathname } = useLocation();
  const isMyLearning = pathname.startsWith('/my-learning');
  const isSaved = pathname.startsWith('/saved');
  const isCatalog = pathname === '/';
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-card">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-bold tracking-tight text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded bg-primary text-primary-foreground">
              <Compass className="h-4 w-4" />
            </span>
            <span className="text-lg">Rabeeb</span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/"
              className={`py-5 text-sm font-semibold transition-colors ${
                isCatalog
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Catalog
            </Link>
            <Link
              to="/my-learning"
              className={`py-5 text-sm font-semibold transition-colors ${
                isMyLearning
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              My Learning
            </Link>
            <Link
              to="/saved"
              className={`py-5 text-sm font-semibold transition-colors ${
                isSaved
                  ? 'border-b-2 border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Saved
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <Link
            to="/signin"
            aria-label="Sign in"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card py-1 pl-1 pr-2.5 transition-colors hover:bg-muted"
          >
            <img
              src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"
              alt="Alex Rivera"
              className="h-7 w-7 rounded-full object-cover"
            />
            <span className="hidden lg:inline text-xs font-semibold">
              Alex R.
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
