import React, { useState, useEffect } from 'react';
import { getVentas, createVenta, getClientes, getProductos } from '../services/api';

function Ventas() {
  const [ventas, setVentas] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [productos, setProductos] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    cliente: '',
    items: [{ producto: '', cantidad: 1 }]
  });

  useEffect(() => {
    loadVentas();
    loadClientes();
    loadProductos();
  }, []);

  const loadVentas = async () => {
    try {
      const response = await getVentas();
      setVentas(response.data);
    } catch (error) {
      console.error('Error cargando ventas:', error);
      alert('Error al cargar ventas');
    }
  };

  const loadClientes = async () => {
    try {
      const response = await getClientes();
      setClientes(response.data);
    } catch (error) {
      console.error('Error cargando clientes:', error);
    }
  };

  const loadProductos = async () => {
    try {
      const response = await getProductos();
      setProductos(response.data);
    } catch (error) {
      console.error('Error cargando productos:', error);
    }
  };

  const handleAddItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { producto: '', cantidad: 1 }]
    });
  };

  const handleRemoveItem = (index) => {
    const newItems = formData.items.filter((_, i) => i !== index);
    setFormData({ ...formData, items: newItems });
  };

  const handleItemChange = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.cliente || formData.items.length === 0) {
      alert('Por favor completa todos los campos');
      return;
    }
    try {
      await createVenta(formData);
      setShowModal(false);
      setFormData({ cliente: '', items: [{ producto: '', cantidad: 1 }] });
      loadVentas();
      loadProductos(); // Recargar para actualizar stock
    } catch (error) {
      console.error('Error creando venta:', error);
      alert('Error al crear venta: ' + (error.response?.data?.error || error.message));
    }
  };

  const getProductoNombre = (productoId) => {
    const producto = productos.find(p => p._id === productoId);
    return producto ? producto.nombre : 'N/A';
  };

  const getClienteNombre = (clienteId) => {
    const cliente = clientes.find(c => c._id === clienteId);
    return cliente ? cliente.nombre : 'N/A';
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <h2 className="card-title">💰 Ventas</h2>
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>
            ➕ Nueva Venta
          </button>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Cliente</th>
              <th>Items</th>
              <th>Total</th>
              <th>Fecha</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            {ventas.map(venta => (
              <tr key={venta._id}>
                <td>{venta._id.slice(-6)}</td>
                <td>{venta.cliente?.nombre || getClienteNombre(venta.cliente)}</td>
                <td>
                  {venta.items?.map((item, idx) => (
                    <div key={idx}>
                      {item.producto?.nombre || getProductoNombre(item.producto)} x {item.cantidad}
                    </div>
                  ))}
                </td>
                <td className="price-cell">${venta.total.toFixed(2)}</td>
                <td>{new Date(venta.fecha).toLocaleDateString()}</td>
                <td>
                  <span className={`badge ${
                    venta.estado === 'completada' ? 'badge-success' : 
                    venta.estado === 'pendiente' ? 'badge-warning' : 
                    'badge-danger'
                  }`}>
                    {venta.estado === 'completada' ? '✅ ' : 
                     venta.estado === 'pendiente' ? '⏳ ' : 
                     '❌ '}
                    {venta.estado}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal">
          <div className="modal-content" style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h3 className="modal-title">Nueva Venta</h3>
              <button className="close-btn" onClick={() => setShowModal(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Cliente *</label>
                <select
                  className="form-input"
                  value={formData.cliente}
                  onChange={(e) => setFormData({ ...formData, cliente: e.target.value })}
                  required
                >
                  <option value="">Seleccionar cliente</option>
                  {clientes.map(cliente => (
                    <option key={cliente._id} value={cliente._id}>
                      {cliente.nombre} - {cliente.email}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Productos</label>
                {formData.items.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    gap: '1rem', 
                    marginBottom: '1rem',
                    alignItems: 'flex-end'
                  }}>
                    <div style={{ flex: 2 }}>
                      <select
                        className="form-input"
                        value={item.producto}
                        onChange={(e) => handleItemChange(index, 'producto', e.target.value)}
                        required
                      >
                        <option value="">Seleccionar producto</option>
                        {productos.filter(p => p.activo && p.stock > 0).map(producto => (
                          <option key={producto._id} value={producto._id}>
                            {producto.nombre} - ${producto.precio.toFixed(2)} (Stock: {producto.stock})
                          </option>
                        ))}
                      </select>
                    </div>
                    <div style={{ flex: 1 }}>
                      <input
                        type="number"
                        min="1"
                        className="form-input"
                        placeholder="Cantidad"
                        value={item.cantidad}
                        onChange={(e) => handleItemChange(index, 'cantidad', parseInt(e.target.value) || 1)}
                        required
                      />
                    </div>
                    {formData.items.length > 1 && (
                      <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => handleRemoveItem(index)}
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleAddItem}
                >
                  + Agregar Producto
                </button>
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Crear Venta
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Ventas;



