const pool = require('../config/db');

const DEFAULT_USER_ID = 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11';

// Place order
const placeOrder = async (req, res) => {
  try {
    const { shipping_address } = req.body;

    // Get cart items
    const cartItems = await pool.query(
      `SELECT c.quantity, p.id as product_id, p.price, p.stock
       FROM cart c
       LEFT JOIN products p ON c.product_id = p.id
       WHERE c.user_id = $1`,
      [DEFAULT_USER_ID]
    );

    if (cartItems.rows.length === 0) {
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // Calculate total
    const total = cartItems.rows.reduce((sum, item) => {
      return sum + item.price * item.quantity;
    }, 0);

    // Create order
    const order = await pool.query(
      `INSERT INTO orders (user_id, total_amount, shipping_address, status)
       VALUES ($1, $2, $3, 'confirmed') RETURNING *`,
      [DEFAULT_USER_ID, total, shipping_address]
    );

    const orderId = order.rows[0].id;

    // Insert order items
    for (const item of cartItems.rows) {
      await pool.query(
        `INSERT INTO order_items (order_id, product_id, quantity, price)
         VALUES ($1, $2, $3, $4)`,
        [orderId, item.product_id, item.quantity, item.price]
      );

      // Update stock
      await pool.query(
        'UPDATE products SET stock = stock - $1 WHERE id = $2',
        [item.quantity, item.product_id]
      );
    }

    // Clear cart
    await pool.query('DELETE FROM cart WHERE user_id = $1', [DEFAULT_USER_ID]);

    res.json({ 
      message: 'Order placed successfully!',
      order_id: orderId,
      total_amount: total
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get order history
const getOrders = async (req, res) => {
  try {
    const orders = await pool.query(
      `SELECT o.*, 
        json_agg(json_build_object(
          'product_id', oi.product_id,
          'quantity', oi.quantity,
          'price', oi.price,
          'name', p.name,
          'images', p.images
        )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [DEFAULT_USER_ID]
    );
    res.json(orders.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single order
const getOrderById = async (req, res) => {
  try {
    const { id } = req.params;
    const order = await pool.query(
      `SELECT o.*, 
        json_agg(json_build_object(
          'product_id', oi.product_id,
          'quantity', oi.quantity,
          'price', oi.price,
          'name', p.name,
          'images', p.images
        )) as items
       FROM orders o
       LEFT JOIN order_items oi ON o.id = oi.order_id
       LEFT JOIN products p ON oi.product_id = p.id
       WHERE o.id = $1
       GROUP BY o.id`,
      [id]
    );
    if (order.rows.length === 0) {
      return res.status(404).json({ error: 'Order not found' });
    }
    res.json(order.rows[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { placeOrder, getOrders, getOrderById };