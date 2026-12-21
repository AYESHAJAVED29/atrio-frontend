import { Outlet } from 'react-router-dom';
import useTheme from '../hooks/useTheme.js';

export default function MainLayout() {
  const { theme } = useTheme();
  return (
    <div className="app-shell" data-theme={theme}>
      <header className="app-header">Atrio</header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  );
}
