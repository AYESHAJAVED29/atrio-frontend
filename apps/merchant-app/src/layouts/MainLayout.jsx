import { Outlet } from 'react-router-dom';
export default function MainLayout() {
  return (
    <div>
      <header>Atrio</header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}
