const express = require('express');
const router = express.Router();
const Venta = require('../models/Venta');
const Producto = require('../models/Producto');

// Obtener todas las ventas
router.get('/', async (req, res) => {
  try {
    const ventas = await Venta.find()
      .populate('cliente', 'nombre email')
      .populate('items.producto', 'nombre precio')
      .sort({ fecha: -1 });
    res.json(ventas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener una venta por ID
router.get('/:id', async (req, res) => {
  try {
    const venta = await Venta.findById(req.params.id)
      .populate('cliente')
      .populate('items.producto');
    if (!venta) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }
    res.json(venta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Crear una nueva venta
router.post('/', async (req, res) => {
  try {
    const { cliente, items } = req.body;

    // Calcular totales y validar stock
    let total = 0;
    for (const item of items) {
      const producto = await Producto.findById(item.producto);
      if (!producto) {
        return res.status(404).json({ error: `Producto ${item.producto} no encontrado` });
      }
      if (producto.stock < item.cantidad) {
        return res.status(400).json({ 
          error: `Stock insuficiente para ${producto.nombre}. Disponible: ${producto.stock}` 
        });
      }
      item.precioUnitario = producto.precio;
      item.subtotal = producto.precio * item.cantidad;
      total += item.subtotal;
    }

    const venta = new Venta({
      cliente,
      items,
      total
    });

    // Actualizar stock de productos
    for (const item of items) {
      await Producto.findByIdAndUpdate(item.producto, {
        $inc: { stock: -item.cantidad }
      });
    }

    await venta.save();
    const ventaPopulada = await Venta.findById(venta._id)
      .populate('cliente')
      .populate('items.producto');
    
    res.status(201).json(ventaPopulada);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Actualizar estado de una venta
router.put('/:id/estado', async (req, res) => {
  try {
    const { estado } = req.body;
    const venta = await Venta.findByIdAndUpdate(
      req.params.id,
      { estado },
      { new: true, runValidators: true }
    ).populate('cliente').populate('items.producto');
    
    if (!venta) {
      return res.status(404).json({ error: 'Venta no encontrada' });
    }
    res.json(venta);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;





