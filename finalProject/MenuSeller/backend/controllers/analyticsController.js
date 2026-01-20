exports.getAnalytics = async (req, res) => {
  // TODO: Implement real analytics logic
  res.json({
    topSellers: [
      { name: 'Pizza', sold: 120 },
      { name: 'Burger', sold: 90 }
    ],
    salesStats: {
      today: 200,
      week: 1200,
      month: 5000
    }
  });
}; 