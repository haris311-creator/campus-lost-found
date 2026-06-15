import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Lost',
    contact_info: '',
    image: null
  });

  // API se data fetch karna
  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/api/items/');
      setItems(response.data);
    } catch (error) {
      console.error('Error fetching items:', error);
    }
  };

  // Form handle karna
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0]
    });
  };

  // Form submit karna
  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('title', formData.title);
    data.append('description', formData.description);
    data.append('category', formData.category);
    data.append('contact_info', formData.contact_info);
    if (formData.image) {
      data.append('image', formData.image);
    }

    try {
      await axios.post('http://127.0.0.1:8000/api/items/', data, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      fetchItems(); // Refresh list
      // Form clear karein
      setFormData({
        title: '',
        description: '',
        category: 'Lost',
        contact_info: '',
        image: null
      });
      alert('Item added successfully!');
    } catch (error) {
      console.error('Error adding item:', error);
      alert('Error adding item');
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎓 Campus Lost & Found</h1>
      </header>

      <div className="container">
        {/* Add Item Form */}
        <div className="form-section">
          <h2>Add New Item</h2>
          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="title"
              placeholder="Item Title"
              value={formData.title}
              onChange={handleChange}
              required
            />
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              required
            />
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>
            <input
              type="text"
              name="contact_info"
              placeholder="Contact Info (Phone/Email)"
              value={formData.contact_info}
              onChange={handleChange}
              required
            />
            <input
              type="file"
              name="image"
              onChange={handleFileChange}
              accept="image/*"
            />
            <button type="submit">Add Item</button>
          </form>
        </div>

        {/* Items List */}
        <div className="items-section">
          <h2>All Items</h2>
          <div className="items-grid">
            {items.map((item) => (
              <div key={item.id} className={`item-card ${item.category.toLowerCase()}`}>
                {item.image && (
                  <img src={item.image} alt={item.title} />
                )}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className={`badge ${item.category.toLowerCase()}`}>
                  {item.category}
                </span>
                <p><strong>Contact:</strong> {item.contact_info}</p>
                <small>Posted: {new Date(item.created_at).toLocaleDateString()}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;