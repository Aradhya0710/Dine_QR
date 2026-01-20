import React, { useEffect, useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userObj = JSON.parse(localStorage.getItem('user'));
    setUser(userObj);
  }, []);

  if (!user) {
    return <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow text-center mt-8">Not logged in.</div>;
  }

  return (
    <div className="max-w-md mx-auto p-8 bg-white rounded-xl shadow mt-8">
      <h2 className="text-2xl font-bold mb-4 text-blue-800">Profile</h2>
      <div className="mb-2"><span className="font-semibold">Name:</span> {user.name}</div>
      <div className="mb-2"><span className="font-semibold">Email:</span> {user.email}</div>
      <div className="mb-2"><span className="font-semibold">Role:</span> {user.role.charAt(0).toUpperCase() + user.role.slice(1)}</div>
      <div className="text-gray-500 text-sm mt-4">Account created: {user.createdAt ? new Date(user.createdAt).toLocaleString() : 'N/A'}</div>
    </div>
  );
};

export default Profile; 