import { parentPort } from "worker_threads";
import pool from "../config/db.js";

async function processUsers() {
  const client = await pool.connect();

  try {
    const batchSize = 500;

    while (true) {
      // Fetch unprocessed users with loan rate
      const result = await client.query(`
        SELECT u.id, u.amount, u.tenure_years, l.rate_of_interest
        FROM public.users u
        JOIN public.loan l ON u.loan_id = l.id
        WHERE u.is_processed = false
        LIMIT $1
      `, [batchSize]);

      if (result.rows.length === 0) break;

      for (const user of result.rows) {
        const P = Number(user.amount);
        const r = Number(user.rate_of_interest) / 100;
        console.log(r, 'rate of interest')
        const t = Number(user.tenure_years);
        const n = 1;

        const A = P * Math.pow((1 + (r/n)), (t * n));
        const interest = A - P;

        await client.query(`
          UPDATE public.users
          SET compound_amount = $1,
              interest = $2,
              is_processed = true
          WHERE id = $3
        `, [A, interest, user.id]);
      }
    }

    parentPort.postMessage("DONE");

  } catch (err) {
    parentPort.postMessage({ error: err.message });
  } finally {
    client.release();
  }
}

parentPort.on("message", async () => {
  await processUsers();
});
