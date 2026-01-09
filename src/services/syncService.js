const localDb = require("../db/localDb");
const centralDb = require("../db/centralDb");

exports.syncPendingRecords = async () => {
  const [records] = await localDb.query(
    "SELECT * FROM sync_queue WHERE sync_status='PENDING'"
  );

  for (const record of records) {
    const centralConn = await centralDb.getConnection();

    try {
      await centralConn.beginTransaction();

      if (record.table_name === "users") {
        const [[user]] = await localDb.query(
          "SELECT * FROM users WHERE id=?",
          [record.record_id]
        );

        if (user) {
          await centralConn.query(
            "REPLACE INTO users VALUES (?, ?, ?, ?)",
            [user.id, user.name, user.email, user.updated_at]
          );
        }
      }

      if (record.table_name === "orders") {
        const [[order]] = await localDb.query(
          "SELECT * FROM orders WHERE id=?",
          [record.record_id]
        );

        if (order) {
          await centralConn.query(
            "REPLACE INTO orders VALUES (?, ?, ?, ?, ?)",
            [order.id, order.user_id, order.amount, order.status, order.updated_at]
          );
        }
      }

      await localDb.query(
        "UPDATE sync_queue SET sync_status='SYNCED' WHERE id=?",
        [record.id]
      );

      await centralConn.commit();
    } catch (err) {
      await centralConn.rollback();
      await localDb.query(
        "UPDATE sync_queue SET retry_count=retry_count+1, sync_status='FAILED' WHERE id=?",
        [record.id]
      );
    } finally {
      centralConn.release();
    }
  }
};
