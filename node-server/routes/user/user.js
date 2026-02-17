import express from "express";
import multer from "multer";
import ExcelJS from "exceljs";
import fs from "fs";
import pool from "../../config/db.js";
import { startInterestWorker } from "../../utils/startInterestWorker.js";

const router = express.Router();


const upload = multer({
    dest: "uploads/",
});

router.get("/", async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT 
        u.id,
        u.name,
        u.amount,
        u.tenure_years,
        u.compound_amount,
        u.interest,
        u.is_processed,
        l.loan_name,
        l.rate_of_interest
      FROM public.users u
      JOIN public.loan l ON u.loan_id = l.id
      ORDER BY u.id DESC
    `);

        res.json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (err) {
        console.error("Error fetching users:", err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.get("/report", async (req, res) => {
    try {
        const result = await pool.query(`
      SELECT 
        u.id,
        u.name,
        u.amount,
        u.tenure_years,
        u.compound_amount,
        u.interest,
        l.loan_name,
        l.rate_of_interest
      FROM public.users u
      JOIN public.loan l ON u.loan_id = l.id
      WHERE u.compound_amount IS NOT NULL
      ORDER BY 
        u.compound_amount DESC,
        u.interest DESC
    `);

        res.json({
            success: true,
            count: result.rows.length,
            data: result.rows
        });

    } catch (err) {
        console.error("Error generating report:", err);
        res.status(500).json({
            success: false,
            error: err.message
        });
    }
});

router.post("/upload", upload.single("file"), async (req, res) => {
    const filePath = req.file.path;

    const batchSize = 500;
    let batch = [];
    let totalInserted = 0;

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const loanResult = await client.query("SELECT id, loan_name FROM public.loan");
        const loanMap = {};

        loanResult.rows.forEach(row => {
            loanMap[row.loan_name] = row.id;
        });

        const workbook = new ExcelJS.stream.xlsx.WorkbookReader(filePath);

        for await (const worksheet of workbook) {
            for await (const row of worksheet) {

                if (row.number === 1) continue; // skip header

                const name = row.getCell(1).value;
                const loanName = row.getCell(2).value;
                const amount = row.getCell(3).value;
                const tenure = row.getCell(4).value;

                const loanId = loanMap[loanName];

                if (!loanId) {
                    throw new Error(`Loan not found: ${loanName}`);
                }

                batch.push([name, loanId, amount, tenure]);

                if (batch.length >= batchSize) {
                    const values = batch
                        .map((_, i) =>
                            `($${i * 4 + 1}, $${i * 4 + 2}, $${i * 4 + 3}, $${i * 4 + 4})`
                        )
                        .join(",");

                    await client.query(
                        `INSERT INTO public.users (name, loan_id, amount, tenure_years)
                        VALUES ${values}`,
                        batch.flat()
                    );

                    totalInserted += batch.length;
                    batch = [];
                }
            }
            break;
        }

        // Insert remaining
        if (batch.length > 0) {
            const values = batch
                .map((_, i) =>
                    `($${i * 4 + 1}, $${i * 4 + 2}, $${i * 4 + 3}, $${i * 4 + 4})`
                )
                .join(",");

            await client.query(
                `INSERT INTO public.users (name, loan_id, amount, tenure_years)
                VALUES ${values}`,
                batch.flat()
            );

            totalInserted += batch.length;
        }

        await client.query("COMMIT");

        startInterestWorker();

        client.release();
        fs.unlinkSync(filePath);

        res.json({
            success: true,
            inserted: totalInserted,
            message: "Users uploaded. Interest calculation started."
        });

    } catch (err) {
        await client.query("ROLLBACK");
        client.release();
        fs.unlinkSync(filePath);

        res.status(500).json({
            success: false,
            error: err.message,
        });
    }
});

export default router;
