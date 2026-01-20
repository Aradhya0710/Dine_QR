import React, { useEffect, useState } from 'react';

const API_URL = 'http://localhost:5000/api/menu';
const ORDER_URL = 'http://localhost:5000/api/orders';

const CustomerMenu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderStatus, setOrderStatus] = useState('');
  const [orderType, setOrderType] = useState('dine-in');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [showLocationPicker, setShowLocationPicker] = useState(false);

  // Predefined delivery addresses (like Zomato)
  const predefinedAddresses = [
    '123 Main Street, Downtown',
    '456 Oak Avenue, Midtown',
    '789 Pine Road, Uptown',
    '321 Elm Street, Westside',
    '654 Maple Drive, Eastside',
    '987 Cedar Lane, North District',
    '147 Birch Way, South District',
    '258 Spruce Court, Central Plaza'
  ];

  // Extract table number from URL or default to 'Takeaway'
  const urlParams = new URLSearchParams(window.location.search);
  const urlTableNumber = urlParams.get('table') || 'Table-1';
  
  // Set initial values from URL
  useEffect(() => {
    if (urlTableNumber) {
      // Table number is automatically set from QR code URL
    }
  }, [urlTableNumber]);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setMenuItems(data.filter(item => item.available));
      setLoading(false);
    };
    fetchMenu();
  }, []);

  const addToCart = (item) => {
    setCart(prev => {
      const found = prev.find(i => i._id === item._id);
      if (found) {
        return prev.map(i => i._id === item._id ? { ...i, qty: i.qty + 1 } : i);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(i => i._id !== id));
  };

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  const placeOrder = async () => {
    if (cart.length === 0) return;
    setOrderStatus('Placing order...');
    
    // Extract table number from URL or default to 'Takeaway'
    const urlParams = new URLSearchParams(window.location.search);
    const tableNumber = urlParams.get('table') || 'Table-1';
    const orderType = tableNumber === 'Takeaway' ? 'takeaway' : 'dine-in';
    
    const order = {
      items: cart.map(i => ({ menuItem: i._id, quantity: i.qty })),
      total,
      customerName: 'Guest', // Replace with real name if available
      tableNumber: orderType === 'dine-in' ? urlTableNumber : (orderType === 'takeaway' ? 'Takeaway' : 'Delivery'),
      orderType: orderType,
      deliveryAddress: orderType === 'delivery' ? deliveryAddress : undefined,
    };
    console.log('Sending order:', order);
    try {
      const token = localStorage.getItem('token');
      const res = await fetch(ORDER_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(token && { Authorization: `Bearer ${token}` }),
        },
        body: JSON.stringify(order),
      });
      if (res.ok) {
        setOrderStatus('Order placed successfully!');
        setCart([]);
      } else {
        const errorData = await res.json();
        console.error('Order placement failed:', errorData);
        setOrderStatus(`Failed to place order: ${errorData.error || 'Unknown error'}`);
      }
    } catch (error) {
      console.error('Order placement error:', error);
      setOrderStatus('Failed to place order.');
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">Our Menu</h1>
      
      {/* Order Type Selection */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Type</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex items-center space-x-4">
            <input
              type="radio"
              id="dine-in"
              name="orderType"
              value="dine-in"
              checked={orderType === 'dine-in'}
              onChange={(e) => setOrderType(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="dine-in" className="text-gray-700 font-medium">Dine-in</label>
          </div>
          
          <div className="flex items-center space-x-4">
            <input
              type="radio"
              id="takeaway"
              name="orderType"
              value="takeaway"
              checked={orderType === 'takeaway'}
              onChange={(e) => setOrderType(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="takeaway" className="text-gray-700 font-medium">Takeaway</label>
          </div>
          
          <div className="flex items-center space-x-4">
            <input
              type="radio"
              id="delivery"
              name="orderType"
              value="delivery"
              checked={orderType === 'delivery'}
              onChange={(e) => setOrderType(e.target.value)}
              className="w-4 h-4 text-blue-600"
            />
            <label htmlFor="delivery" className="text-gray-700 font-medium">Delivery</label>
          </div>
        </div>
        
        {/* Conditional Inputs */}
        {orderType === 'dine-in' && (
          <div className="mt-4">
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
                <span className="text-blue-800 font-medium">Table {urlTableNumber}</span>
              </div>
              <p className="text-sm text-blue-600 mt-1">Your table number is automatically detected from the QR code</p>
            </div>
          </div>
        )}
        
        {orderType === 'delivery' && (
          <div className="mt-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-sm font-medium text-gray-700">
                  Delivery Address
                </label>
                <button
                  type="button"
                  onClick={() => setShowLocationPicker(true)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Change Location
                </button>
              </div>
              
              {deliveryAddress ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-start space-x-3">
                    <svg className="w-5 h-5 text-green-600 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <p className="text-green-800 font-medium">{deliveryAddress}</p>
                      <p className="text-sm text-green-600">Delivery address selected</p>
                    </div>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowLocationPicker(true)}
                  className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 hover:bg-blue-50 transition-colors"
                >
                  <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-gray-600 font-medium">Select Delivery Location</p>
                  <p className="text-sm text-gray-500">Tap to choose your delivery address</p>
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {menuItems.map(item => (
            <div key={item._id} className="bg-gradient-to-br from-blue-50 to-purple-100 border rounded-xl p-6 shadow flex flex-col hover:shadow-xl transition">
              <h3 className="font-bold text-lg mb-2 text-blue-900">{item.name}</h3>
              <p className="mb-1 text-blue-700 font-semibold">${item.price}</p>
              <p className="mb-2 text-gray-600">{item.description}</p>
              <button className="bg-blue-700 hover:bg-blue-900 text-white px-4 py-2 rounded-lg mt-auto font-semibold transition" onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-4 text-purple-800">Cart</h2>
        {cart.length === 0 ? <div className="text-gray-500">No items in cart.</div> : (
          <ul className="divide-y divide-blue-100">
            {cart.map(item => (
              <li key={item._id} className="flex justify-between items-center py-2">
                <span className="font-medium">{item.name} x {item.qty}</span>
                <span className="text-blue-700 font-semibold">${item.price * item.qty}</span>
                <button className="text-red-600 ml-2 hover:underline" onClick={() => removeFromCart(item._id)}>Remove</button>
              </li>
            ))}
          </ul>
        )}
        <div className="font-bold mt-4 text-lg">Total: <span className="text-blue-900">${total}</span></div>
        <button
          className="bg-gradient-to-r from-blue-700 to-purple-700 text-white px-6 py-2 rounded-lg mt-4 font-bold shadow hover:from-blue-900 hover:to-purple-900 transition"
          onClick={placeOrder}
          disabled={cart.length === 0}
        >
          Place Order
        </button>
        {orderStatus && <div className="mt-2 text-blue-700 font-semibold">{orderStatus}</div>}
      </div>
     
      {/* Location Picker Modal */}
      {showLocationPicker && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 max-h-[80vh] overflow-hidden">
            <div className="p-6 border-b">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-800">Select Delivery Location</h3>
                <button
                  onClick={() => setShowLocationPicker(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Popular Locations
                  </label>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {predefinedAddresses.map((address, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          setDeliveryAddress(address);
                          setShowLocationPicker(false);
                        }}
                        className="w-full text-left p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                      >
                        <div className="flex items-start space-x-3">
                          <svg className="w-5 h-5 text-gray-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                          <div>
                            <p className="text-gray-800 font-medium">{address}</p>
                            <p className="text-sm text-gray-500">Estimated delivery: 25-35 min</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="border-t pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Custom Address
                  </label>
                  <textarea
                    placeholder="Enter your custom delivery address..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows="3"
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    value={deliveryAddress}
                  />
                  <button
                    onClick={() => setShowLocationPicker(false)}
                    className="w-full mt-3 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
                  >
                    Confirm Address
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerMenu; 