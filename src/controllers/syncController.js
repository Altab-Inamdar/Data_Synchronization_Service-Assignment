const localDb = require("../db/localDb");

exports.getSyncStatus = async (req, res) => {
  try {
    const [rows] = await localDb.query(`
      SELECT 
        id,
        table_name,
        record_id,
        operation,
        sync_status,
        retry_count,
        last_updated_at
      FROM sync_queue
      ORDER BY last_updated_at DESC
    `);

    const response = {
      pending: [],
      synced: [],
      failed: []
    };

    rows.forEach(row => {
      if (row.sync_status === "PENDING" && row.retry_count > 0) {
        response.failed.push(row);
      } else if (row.sync_status === "PENDING") {
        response.pending.push(row);
      } else if (row.sync_status === "SYNCED") {
        response.synced.push(row);
      }
    });

    res.status(200).json(response);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch sync status",
      error: error.message
    });
  }
};
