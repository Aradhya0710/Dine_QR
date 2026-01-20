import React, { useState } from 'react';
import QRCode from 'react-qr-code';

const QRCodeGenerator = () => {
  const [customUrl, setCustomUrl] = useState('http://192.168.137.1:5173/menu/table-1?table=1');
  const [qrValue, setQrValue] = useState('http://192.168.137.1:5173/menu/table-1?table=1');
  const [showQR, setShowQR] = useState(false);

  const defaultUrls = [
    { name: 'Table 1', url: 'http://192.168.137.1:5173/menu/table-1?table=1' },
    { name: 'Table 2', url: 'http://192.168.137.1:5173/menu/table-2?table=2' },
    { name: 'Table 3', url: 'http://192.168.137.1:5173/menu/table-3?table=3' },
    { name: 'Takeaway', url: 'http://192.168.137.1:5173/menu/takeaway?table=Takeaway' },
    { name: 'Delivery', url: 'http://192.168.137.1:5173/menu/delivery?table=Delivery' },
  ];

  const handleGenerateQR = () => {
    setQrValue(customUrl);
    setShowQR(true);
  };

  const handleDefaultQR = (url) => {
    setQrValue(url);
    setShowQR(true);
  };

  const handleDownloadQR = () => {
    const svg = document.querySelector('#qr-code svg');
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = 'kitchiq-qr.png';
        downloadLink.href = pngFile;
        downloadLink.click();
      };
      img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-extrabold mb-6 text-blue-800">QR Code Generator</h2>
      
      {/* Custom URL Input */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Custom Menu URL</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={customUrl}
            onChange={(e) => setCustomUrl(e.target.value)}
            placeholder="Enter custom menu URL"
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={handleGenerateQR}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
            Generate QR
          </button>
        </div>
      </div>

      {/* Default URLs */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-3 text-gray-700">Quick QR Codes</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {defaultUrls.map((item, index) => (
            <button
              key={index}
              onClick={() => handleDefaultQR(item.url)}
              className="p-3 border border-gray-300 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition text-left"
            >
              <div className="font-medium text-gray-800">{item.name}</div>
              <div className="text-sm text-gray-500 truncate">{item.url}</div>
            </button>
          ))}
        </div>
      </div>

      {/* QR Code Display */}
      {showQR && (
        <div className="text-center">
          <div className="bg-white p-6 rounded-xl shadow-lg inline-block">
            <div id="qr-code" className="mb-4">
              <QRCode
                value={qrValue}
                size={256}
                level="H"
                fgColor="#1e40af"
                bgColor="#ffffff"
              />
            </div>
            <div className="text-sm text-gray-600 mb-4 break-all">{qrValue}</div>
            <button
              onClick={handleDownloadQR}
              className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
            >
              Download QR Code
            </button>
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-blue-800 mb-2">How to use:</h4>
        <ul className="text-sm text-blue-700 space-y-1">
          <li>• Enter a custom menu URL or use the quick options above</li>
          <li>• Generate the QR code and download it</li>
          <li>• Print and place the QR code on tables or menus</li>
          <li>• Customers scan the QR code to access your menu</li>
        </ul>
      </div>
    </div>
  );
};

export default QRCodeGenerator; 