import { v4 as uuidv4 } from "uuid";
import { getPool } from "../config/database.js";
import sql from "mssql";

export async function getCategories(req, res) {
  try {
    const pool = getPool();
    const result = await pool.request().query(`
        SELECT 
          id, name, description, is_deleted, created_by, created_at, updated_at
        FROM Categories
        ORDER BY created_at DESC
      `);

    res.json({
      success: true,
      data: result.recordset,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching categories",
      error: err.message,
    });
  }
}

export async function createCategory(req, res) {
  try {
    const { name, description } = req.validated;
    const categoryId = uuidv4();
    const pool = getPool();

    await pool
      .request()
      .input("id", sql.NVarChar, categoryId)
      .input("name", sql.NVarChar, name)
      .input("description", sql.NVarChar, description || null).query(`
        INSERT INTO Categories (id, name, description)
        VALUES (@id, @name, @description)
      `);

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: { id: categoryId, name, description },
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error creating category",
      error: err.message,
    });
  }
}

export async function updateCategory(req, res) {
  try {
    const { id } = req.params;
    const { name, description } = req.validated;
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

    fields.push("updated_at = GETUTCDATE()");

    await request.query(`
      UPDATE Categories
      SET ${fields.join(", ")}
      WHERE id = @id
    `);

    res.json({
      success: true,
      message: "Category updated successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error updating category",
      error: err.message,
    });
  }
}

export async function deleteCategory(req, res) {
  try {
    const { id } = req.params;
    const pool = getPool();

    await pool.request().input("id", sql.NVarChar, id).query(`
        UPDATE Categories
        SET is_deleted = 1, updated_at = GETUTCDATE()
        WHERE id = @id
      `);

    res.json({
      success: true,
      message: "Category deleted successfully",
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error deleting category",
      error: err.message,
    });
  }
}
