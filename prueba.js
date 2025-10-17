import React, { useState } from 'react';
import axios from 'axios';

function Registrar() {
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    edad: '',
  });

  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMensaje('');

    try {
      // 👇 Aquí se envía al backend
      await axios.post('http://localhost:3000/api/usuarios', formData);
      setMensaje('✅ Registro guardado con éxito.');
      setFormData({ codigo: '', nombre: '', edad: '' });
    } catch (error) {
      console.error(error);
      setMensaje('❌ Error al guardar el registro.');
    }
  };

  return (
    <div className="col-md-6 mx-auto">
      <h2 className="mb-4 text-center">Registrar Usuario</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Código</label>
          <input
            type="text"
            name="codigo"
            className="form-control"
            value={formData.codigo}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            name="nombre"
            className="form-control"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Edad</label>
          <input
            type="number"
            name="edad"
            className="form-control"
            value={formData.edad}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-success w-100">
          Guardar
        </button>
      </form>

      {mensaje && (
        <div className="alert alert-info mt-4 text-center">{mensaje}</div>
      )}
    </div>
  );
}

export default Registrar;
