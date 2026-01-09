const localDb = require('../db/localDb');

exports.createUser = async (req, res) => {
  const { name, email } = req.body;
  const conn = await localDb.getConnection();

  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      "INSERT INTO users (name, email) VALUES (?, ?)",
      [name, email]
    );

    await conn.query(
      "INSERT INTO sync_queue (table_name, record_id, operation, last_updated_at) VALUES ('users', ?, 'INSERT', NOW())",
      [result.insertId]
    );

    await conn.commit();
    res.json({ message: "User created successfully" });
  } catch (err) {
    await conn.rollback();
    res.status(500).json({ error: err.message });
  } finally {
    conn.release();
  }
};

exports.updateUser = async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;

  await localDb.query(
    "UPDATE users SET name=?, email=? WHERE id=?",
    [name, email, id]
  );

  await localDb.query(
    "INSERT INTO sync_queue (table_name, record_id, operation, last_updated_at) VALUES ('users', ?, 'UPDATE', NOW())",
    [id]
  );

  res.json({ message: "User updated successfully" });
};
