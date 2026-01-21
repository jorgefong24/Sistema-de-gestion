import React, { useState, useEffect } from 'react';
import { getClientes, getProductos, getVentas } from '../services/api';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js';
import { Pie } from 'react-chartjs-2';
import './Dashboard.css';

// Registrar componentes de Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);

function Dashboard() {
  const [stats, setStats] = useState({
    totalClientes: 0,
    totalProductos: 0,
    totalVentas: 0,
    ventasTotales: 0
  });

  const [ventasPorEstado, setVentasPorEstado] = useState(null);
  const [productosPorCategoria, setProductosPorCategoria] = useState(null);
  const [topClientes, setTopClientes] = useState([]);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [clientesRes, productosRes, ventasRes] = await Promise.all([
        getClientes(),
        getProductos(),
        getVentas()
      ]);

      const clientes = clientesRes.data;
      const productos = productosRes.data;
      const ventas = ventasRes.data;
      const ventasTotales = ventas.reduce((sum, venta) => sum + venta.total, 0);

      // Calcular ventas por estado
      const estados = {
        completada: 0,
        pendiente: 0,
        cancelada: 0
      };
      ventas.forEach(venta => {
        const estado = venta.estado || 'pendiente';
        estados[estado] = (estados[estado] || 0) + 1;
      });

      setVentasPorEstado({
        labels: ['Completadas', 'Pendientes', 'Canceladas'],
        datasets: [
          {
            label: 'Ventas por Estado',
            data: [estados.completada, estados.pendiente, estados.cancelada],
            backgroundColor: [
              'rgba(46, 204, 113, 0.8)',
              'rgba(243, 156, 18, 0.8)',
              'rgba(231, 76, 60, 0.8)',
            ],
            borderColor: [
              'rgba(46, 204, 113, 1)',
              'rgba(243, 156, 18, 1)',
              'rgba(231, 76, 60, 1)',
            ],
            borderWidth: 2,
          },
        ],
      });

      // Calcular productos por categoría
      const categorias = {};
      productos.forEach(producto => {
        const categoria = producto.categoria || 'Sin categoría';
        categorias[categoria] = (categorias[categoria] || 0) + 1;
      });

      const categoriasArray = Object.keys(categorias);
      const colores = [
        'rgba(102, 126, 234, 0.8)',
        'rgba(118, 75, 162, 0.8)',
        'rgba(52, 152, 219, 0.8)',
        'rgba(155, 89, 182, 0.8)',
        'rgba(241, 196, 15, 0.8)',
        'rgba(230, 126, 34, 0.8)',
        'rgba(46, 204, 113, 0.8)',
        'rgba(26, 188, 156, 0.8)',
      ];

      if (categoriasArray.length > 0) {
        setProductosPorCategoria({
          labels: categoriasArray,
          datasets: [
            {
              label: 'Productos por Categoría',
              data: categoriasArray.map(cat => categorias[cat]),
              backgroundColor: categoriasArray.map((_, i) => colores[i % colores.length]),
              borderColor: categoriasArray.map((_, i) => colores[i % colores.length].replace('0.8', '1')),
              borderWidth: 2,
            },
          ],
        });
      }

      // Calcular top clientes por ventas
      const ventasPorCliente = {};
      ventas.forEach(venta => {
        const clienteId = venta.cliente?._id || venta.cliente;
        if (clienteId) {
          ventasPorCliente[clienteId] = (ventasPorCliente[clienteId] || 0) + venta.total;
        }
      });

      const topClientesArray = Object.entries(ventasPorCliente)
        .map(([clienteId, total]) => {
          const cliente = clientes.find(c => c._id === clienteId);
          return {
            nombre: cliente?.nombre || 'Cliente desconocido',
            total: total
          };
        })
        .sort((a, b) => b.total - a.total)
        .slice(0, 5);

      setTopClientes(topClientesArray);

      setStats({
        totalClientes: clientes.length,
        totalProductos: productos.length,
        totalVentas: ventas.length,
        ventasTotales: ventasTotales.toFixed(2)
      });
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">Dashboard</h1>
      
      {/* Tarjetas de estadísticas */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-value">{stats.totalClientes}</div>
          <div className="stat-label">Total Clientes</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-value">{stats.totalProductos}</div>
          <div className="stat-label">Total Productos</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-value">{stats.totalVentas}</div>
          <div className="stat-label">Total Ventas</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💵</div>
          <div className="stat-value">${stats.ventasTotales}</div>
          <div className="stat-label">Ventas Totales</div>
        </div>
      </div>

      {/* Gráficos */}
      <div className="charts-grid">
        {/* Gráfico de Ventas por Estado */}
        <div className="chart-card">
          <h2 className="chart-title">Ventas por Estado</h2>
          {ventasPorEstado && ventasPorEstado.datasets[0].data.some(val => val > 0) ? (
            <div className="chart-container">
              <Pie 
                data={ventasPorEstado} 
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: {
                      position: 'bottom',
                    },
                    tooltip: {
                      callbacks: {
                        label: function(context) {
                          const label = context.label || '';
                          const value = context.parsed || 0;
                          const total = context.dataset.data.reduce((a, b) => a + b, 0);
                          const percentage = ((value / total) * 100).toFixed(1);
                          return `${label}: ${value} (${percentage}%)`;
                        }
                      }
                    }
                  }
                }}
              />
            </div>
          ) : (
            <div className="no-data">No hay datos de ventas disponibles</div>
          )}
        </div>

        {/* Gráfico de Productos por Categoría */}
        <div className="chart-card">
          <h2 className="chart-title">Productos por Categoría</h2>
          {productosPorCategoria && productosPorCategoria.datasets[0].data.some(val => val > 0) ? (
            <div className="chart-container">
              <Pie 
                data={productosPorCategoria} 
                options={{
                  responsive: true,
                  maintainAspectRatio: true,
                  plugins: {
                    legend: {
                      position: 'bottom',
                    },
                    tooltip: {
                      callbacks: {
                        label: function(context) {
                          const label = context.label || '';
                          const value = context.parsed || 0;
                          const total = context.dataset.data.reduce((a, b) => a + b, 0);
                          const percentage = ((value / total) * 100).toFixed(1);
                          return `${label}: ${value} productos (${percentage}%)`;
                        }
                      }
                    }
                  }
                }}
              />
            </div>
          ) : (
            <div className="no-data">No hay productos categorizados</div>
          )}
        </div>
      </div>

      {/* Top Clientes */}
      {topClientes.length > 0 && (
        <div className="top-clientes-card">
          <h2 className="chart-title">Top 5 Clientes</h2>
          <div className="clientes-list">
            {topClientes.map((cliente, index) => (
              <div key={index} className="cliente-item">
                <div className="cliente-rank">#{index + 1}</div>
                <div className="cliente-info">
                  <div className="cliente-nombre">{cliente.nombre}</div>
                  <div className="cliente-total">${cliente.total.toFixed(2)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
