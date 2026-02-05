import { Outlet } from "react-router-dom";

export default function Layout() {
  return (
    <div>
      {/* Dashboard Navbar */}
      <Outlet />
    </div>
  );
}
