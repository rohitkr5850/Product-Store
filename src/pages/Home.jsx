import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [category, setCategory] = useState('');
  const [sort, setSort] = useState('');

  useEffect(() => {
    fetch('https://dummyjson.com/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to fetch products');
        setLoading(false);
      });
  }, []);

  const filtered = products
    .filter(p => category ? p.category === category : true)
    .sort((a, b) => {
      if (sort === 'low') return a.price - b.price;
      if (sort === 'high') return b.price - a.price;
      return 0;
    });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  const categories = [...new Set(products.map(p => p.category))];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Products</h1>
      <div>
        <select onChange={e => setCategory(e.target.value)} value={category}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select onChange={e => setSort(e.target.value)} value={sort}>
          <option value="">Sort by Price</option>
          <option value="low">Low to High</option>
          <option value="high">High to Low</option>
        </select>
      </div>
      <ul>
        {filtered.map(p => (
          <li key={p.id}>
            <Link to={`/product/${p.id}`}>{p.title}</Link> - ${p.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
