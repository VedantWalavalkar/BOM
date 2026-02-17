import express from "express";
import pool from "../../config/db.js";
const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM public.loan ORDER BY id DESC"
    );

    res.json({
      success: true,
      data: result.rows,
    });
  } catch (err) {
    console.error("Error fetching loans:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

router.get("/loan-report", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        l.loan_name,
        COUNT(u.id) AS total_users,
        SUM(u.compound_amount) AS total_compound,
        SUM(u.interest) AS total_interest
      FROM public.users u
      JOIN public.loan l ON u.loan_id = l.id
      WHERE u.compound_amount IS NOT NULL
      GROUP BY l.loan_name
      ORDER BY total_compound DESC, total_interest DESC
    `);

    res.json({
      success: true,
      data: result.rows
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});


export default router;
