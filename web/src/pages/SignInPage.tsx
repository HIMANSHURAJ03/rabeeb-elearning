import { FormEvent, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function SignInPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [keepSignedIn, setKeepSignedIn] = useState(true);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    navigate('/');
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-4rem)] w-full max-w-md flex-col justify-center px-4 py-12">
      <section
        aria-label="Sign in form"
        className="flex flex-col gap-6 rounded-lg border border-border bg-card p-6 sm:p-8"
      >
        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Sign in to Rabeeb
          </h1>
          <p className="text-sm text-muted-foreground">
            Access your enrolled courses, timestamped notes, and quiz progress.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="web-email"
              className="text-xs font-semibold text-foreground"
            >
              Email address
            </label>
            <input
              id="web-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="alex.rivera@example.com"
              className="w-full rounded border border-border bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="web-password"
                className="text-xs font-semibold text-foreground"
              >
                Password
              </label>
              <a
                href="#forgot"
                className="text-xs font-semibold text-primary hover:underline"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative flex items-center">
              <input
                id="web-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded border border-border bg-background py-2.5 pl-3 pr-10 text-sm text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-2.5 flex items-center justify-center text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={keepSignedIn}
              onChange={(e) => setKeepSignedIn(e.target.checked)}
              className="rounded-sm border-border accent-primary"
            />
            <span className="text-xs text-muted-foreground">
              Keep me signed in on this browser
            </span>
          </label>

          <button
            type="submit"
            className="w-full rounded bg-primary py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Sign In
          </button>
        </form>

        <div className="flex items-center gap-2">
          <span className="h-px flex-1 bg-border" />
          <span className="text-[11px] font-semibold text-muted-foreground">
            OR CONTINUE WITH
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Google
          </button>
          <button
            type="button"
            onClick={() => navigate('/')}
            className="rounded border border-border bg-background px-3 py-2.5 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
          >
            GitHub
          </button>
        </div>

        <p className="text-center text-sm text-muted-foreground">
          New to Rabeeb?{' '}
          <Link
            to="/signup"
            className="font-semibold text-primary hover:underline"
          >
            Create an account
          </Link>
        </p>
      </section>
    </div>
  );
}
