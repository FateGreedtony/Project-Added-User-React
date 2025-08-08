import { useState } from 'react';

function App() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  });

  const [list, setList] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim()) {
      alert('Nama dan Email wajib diisi.');
      return;
    }

    setList((prev) => [...prev, formData]);

    setFormData({ name: '', email: '' });
  };

  return (
    <div style={{
      maxWidth: '500px',
      margin: '2rem auto',
      padding: '2rem',
      border: '1px solid #ccc',
      borderRadius: '8px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h2 style={{ textAlign: 'center' }}>Tambah Data</h2>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input
          type="text"
          name="name"
          placeholder="Nama"
          value={formData.name}
          onChange={handleChange}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ccc' }}
        />

        <button type="submit" style={{
          backgroundColor: '#3498db',
          color: '#fff',
          padding: '0.7rem',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}>
          Tambah ke Daftar
        </button>
      </form>

      <hr style={{ margin: '2rem 0' }} />

      <h3>Daftar Pengguna:</h3>
      {list.length === 0 ? (
        <p>Belum ada data yang ditambahkan</p>
      ) : (
        <ol style={{ paddingLeft: '1.2rem' }}>
          {list.map((entry, index) => (
            <li key={index} style={{ marginBottom: '0.8rem' }}>
              <strong>{entry.name}</strong> - {entry.email}
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

export default App;