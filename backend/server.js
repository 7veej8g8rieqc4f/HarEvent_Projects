const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());
const vendorsPath = path.join(__dirname, 'data', 'vendors.json');
let vendors = JSON.parse(fs.readFileSync(vendorsPath, 'utf-8'));
app.get('/api/vendors', (req, res) => {
  const { search = '', category = '', city = '', event = '' } = req.query;

  let results = [...vendors];

  if (search.trim()) {
    const q = search.toLowerCase();
    results = results.filter(
      (v) =>
        v.name.toLowerCase().includes(q) ||
        v.category.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q)
    );
  }

  if (category.trim()) {
    results = results.filter(
      (v) => v.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (city.trim()) {
    results = results.filter(
      (v) => v.city.toLowerCase() === city.toLowerCase()
    );
  }

  if (event.trim()) {
    results = results.filter((v) =>
      v.tags.some((t) => t.toLowerCase().includes(event.toLowerCase()))
    );
  }

  res.json({
    total: results.length,
    vendors: results,
  });
});

app.get('/api/vendors/featured', (req, res) => {
  const featured = vendors.filter((v) => v.featured);
  res.json({ total: featured.length, vendors: featured });
});

app.get('/api/vendors/:id', (req, res) => {
  const vendor = vendors.find((v) => v.id === parseInt(req.params.id));
  if (!vendor) return res.status(404).json({ error: 'Vendor not found' });
  res.json(vendor);
});

app.get('/api/categories', (req, res) => {
  const categories = [...new Set(vendors.map((v) => v.category))];
  res.json(categories);
});

app.get('/api/cities', (req, res) => {
  const cities = [...new Set(vendors.map((v) => v.city))];
  res.json(cities);
});

app.get('/api/stats', (req, res) => {
  const cities = [...new Set(vendors.map((v) => v.city))];
  const categories = [...new Set(vendors.map((v) => v.category))];
  res.json({
    totalVendors: vendors.length,
    totalCities: cities.length,
    totalCategories: categories.length,
    totalEvents: 500, 
  });
});

app.listen(PORT, () => {
  console.log(`HarEvent API running on http://localhost:${PORT}`);
});
