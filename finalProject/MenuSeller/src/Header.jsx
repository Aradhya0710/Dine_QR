import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [role, setRole] = useState(null);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userObj = JSON.parse(localStorage.getItem('user'));
    setUser(userObj);
    setRole(userObj?.role || null);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.reload();
  };

  return (
    <header className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 shadow-lg text-white">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-extrabold tracking-tight">MenuSeller</span>
        </div>
        <nav className="flex gap-6 text-lg font-medium">
          <Link className="hover:text-yellow-300 transition" to="/">Menu</Link>
          <Link className="hover:text-yellow-300 transition" to="/order-status">Orders</Link>
          {role === 'staff' || role === 'admin' ? (
            <>
              <Link className="hover:text-yellow-300 transition" to="/kitchen">Kitchen</Link>
              <Link className="hover:text-yellow-300 transition" to="/menuseller">Seller</Link>
              <Link className="hover:text-yellow-300 transition" to="/inventory-alerts">Inventory Alerts</Link>
              {role === 'admin' && <Link className="hover:text-yellow-300 transition" to="/qr-generator">QR Generator</Link>}
              {role === 'admin' && <Link className="hover:text-yellow-300 transition" to="/admin/roles">Manage Roles</Link>}
            </>
          ) : null}
        </nav>
        <div className="flex items-center gap-3">
          {!role && <>
            <Link to="/signup" className="bg-white text-blue-700 px-3 py-1 rounded font-semibold hover:bg-yellow-300 hover:text-blue-900 transition">Sign Up</Link>
            <Link to="/signin" className="bg-yellow-300 text-blue-900 px-3 py-1 rounded font-semibold hover:bg-white hover:text-blue-700 transition">Sign In</Link>
          </>}
          {role && (
            <>
              <Link to="/profile" className="bg-white text-blue-700 px-3 py-1 rounded font-semibold hover:bg-yellow-300 hover:text-blue-900 transition">Profile</Link>
              <span className="font-semibold">{role.charAt(0).toUpperCase() + role.slice(1)}</span>
              <button onClick={handleLogout} className="bg-red-500 text-white px-3 py-1 rounded font-semibold hover:bg-red-700 transition">Logout</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header; 