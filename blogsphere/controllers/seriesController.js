import { v4 as uuidv4 } from "uuid";
import { getPool } from "../config/database.js";
import sql from "mssql";

export async function getSeries(req, res) {
  try {
    const pool = getPool();
    const result = await pool.request().query(`
        SELECT 
          id, name, description, status, created_by, created_at, updated_at
        FROM Series
        ORDER BY created_at DESC
      `);

    res.json({
      success: true,
      data: result.recordset,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching series",
      error: err.message,
    });
  }
}

export async function createSeries(req, res) {
  try {
    const { name, description, status } = req.validated;
    const seriesId = uuidv4();
    const pool = getPool();

    await pool
      .request()
      .input("id", sql.NVarChar, seriesId)
      .input("name", sql.NVarChar, name)
      .input("description", sql.NVarChar, description || null)
      .input("status", sql.NVarChar, status || "Active").query(`
        INSERT INTO Series (id, name, description, status)
        VALUES (@id, @name, @description, @status)
      `);

    res.status(201).json({
      success: true,
      message: "Series created successfully",
      data: { id: seriesId },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error creating series",
      error: err.message,
    });
  }
}

export async function updateSeries(req, res) {
  try {
    const { id } = req.params;
    const { name, description, status } = req.validated;
    const pool = getPool();

    const fields = [];
    const request = pool.request();

    request.input("id", sql.NVarChar, id);

    if (name !== undefined) {
      fields.push("name = @name");
      request.input("name", sql.NVarChar, name);
    }
    if (description !== undefined) {
      fields.push("description = @description");
      request.input("description", sql.NVarChar, description);
    }
    if (status !== undefined) {
      fields.push("status = @status");
      request.input("status", sql.NVarChar, status);
    }

    fields.push("updated_at = GETUTCDATE()");

    await request.query(`
      UPDATE Series
      SET ${fields.join(", ")}
      WHERE id = @id
    `);

    res.json({
      success: true,
      message: "Series updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error updating series",
      error: err.message,
    });
  }
}

export async function deleteSeries(req, res) {
  try {
    const { id } = req.params;
    const pool = getPool();

    // Soft delete by archiving
    await pool.request().input("id", sql.NVarChar, id).query(`
        UPDATE Series
        SET status = 'Inactive', updated_at = GETUTCDATE()
        WHERE id = @id
      `);

    res.json({
      success: true,
      message: "Series deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error deleting series",
      error: err.message,
    });
  }
}
