const localDb = require("../db/localDb");

exports.createOrder = async (req, res) => {
  const { user_id, amount, status } = req.body;

  const [result] = await localDb.query(
    "INSERT INTO orders (user_id, amount, status) VALUES (?, ?, ?)",
    [user_id, amount, status]
  );

  await localDb.query(
    "INSERT INTO sync_queue (table_name, record_id, operation, last_updated_at) VALUES ('orders', ?, 'INSERT', NOW())",
    [result.insertId]
  );

  res.json({ message: "Order created successfully" });
};

exports.updateOrder = async (req, res) => {
  const { id } = req.params;
  const { amount, status } = req.body;

  await localDb.query(
    "UPDATE orders SET amount=?, status=? WHERE id=?",
    [amount, status, id]
  );

  await localDb.query(
    "INSERT INTO sync_queue (table_name, record_id, operation, last_updated_at) VALUES ('orders', ?, 'UPDATE', NOW())",
    [id]
  );

  res.json({ message: "Order updated successfully" });
};
