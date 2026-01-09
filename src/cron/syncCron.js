const cron = require("node-cron");
const { isOnline } = require("../utils/network.js");
const { syncPendingRecords } = require("../services/syncService.js");

cron.schedule("*/2 * * * *", async () => {
  console.log("Cron triggered");

  if (!isOnline()) {
    console.log("System offline. Sync skipped.");
    return;
  }

  await syncPendingRecords();
});
