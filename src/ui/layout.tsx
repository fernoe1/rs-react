import { Link, Outlet } from 'react-router-dom';

export function Layout() {
  return (
    <main>
      <nav>
        <Link to="/">Characters</Link>
        <Link to="/about">About</Link>
      </nav>
      <Outlet />
    </main>
  );
}
