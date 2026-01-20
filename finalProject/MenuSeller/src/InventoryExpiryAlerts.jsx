import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/inventory';

const InventoryExpiryAlerts = () => {
  const [expiringItems, setExpiringItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchExpiringItems();
  }, []);

  const fetchExpiringItems = async () => {
    setLoading(true);
    setError('');
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(`${API_URL}/expiring`, {
        headers: {
          ...(token && { Authorization: `Bearer ${token}` }),
        },
      });
      const data = await res.json();
      if (res.ok) {
        setExpiringItems(data);
      } else {
        setError(data.error || 'Failed to fetch expiring items');
      }
    } catch {
      setError('Failed to fetch expiring items');
    }
    setLoading(false);
  };

  const getDaysUntilExpiry = (expiryDate) => {
    const days = Math.ceil((new Date(expiryDate) - new Date()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const getAlertColor = (days) => {
    if (days <= 0) return 'bg-red-100 border-red-500 text-red-800';
    if (days <= 1) return 'bg-orange-100 border-orange-500 text-orange-800';
    if (days <= 2) return 'bg-yellow-100 border-yellow-500 text-yellow-800';
    return 'bg-green-100 border-green-500 text-green-800';
  };

  const getAlertIcon = (days) => {
    if (days <= 0) return '🚨';
    if (days <= 1) return '⚠️';
    if (days <= 2) return '⚠️';
    return '✅';
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-extrabold mb-6 text-blue-800">Inventory Expiry Alerts</h2>
      
      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : error ? (
        <div className="text-red-600 text-center py-8">{error}</div>
      ) : (
        <>
          {expiringItems.length === 0 ? (
            <div className="text-center py-8 text-green-600">
              <div className="text-4xl mb-2">✅</div>
              <div className="text-lg font-semibold">No items expiring soon!</div>
              <div className="text-sm text-gray-500 mt-2">All inventory items are well within their expiry dates.</div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-sm text-gray-600 mb-4">
                Showing items expiring within the next 2 days
              </div>
              {expiringItems.map(item => {
                const daysUntilExpiry = getDaysUntilExpiry(item.expiryDate);
                const alertColor = getAlertColor(daysUntilExpiry);
                const alertIcon = getAlertIcon(daysUntilExpiry);
                
                return (
                  <div key={item._id} className={`border-l-4 p-4 rounded-lg ${alertColor}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{alertIcon}</span>
                        <div>
                          <div className="font-semibold text-lg">{item.name}</div>
                          <div className="text-sm opacity-75">
                            Quantity: {item.quantity} units
                          </div>
                          <div className="text-sm opacity-75">
                            Expires: {new Date(item.expiryDate).toLocaleDateString()}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className={`font-bold text-lg ${
                          daysUntilExpiry <= 0 ? 'text-red-600' : 
                          daysUntilExpiry <= 1 ? 'text-orange-600' : 
                          'text-yellow-600'
                        }`}>
                          {daysUntilExpiry <= 0 ? 'EXPIRED' : 
                           daysUntilExpiry === 1 ? '1 day left' : 
                           `${daysUntilExpiry} days left`}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
          
          <div className="mt-8 p-4 bg-blue-50 rounded-lg">
            <h4 className="font-semibold text-blue-800 mb-2">About Expiry Alerts</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• 🚨 Red: Items that have expired</li>
              <li>• ⚠️ Orange: Items expiring today or tomorrow</li>
              <li>• ⚠️ Yellow: Items expiring within 2 days</li>
              <li>• ✅ Green: Items with plenty of time left</li>
              <li>• Daily checks run automatically at 9 AM</li>
              <li>• Alerts are logged to the server console</li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default InventoryExpiryAlerts; 