import { v4 as uuidv4 } from "uuid"
import { getPool } from "../config/database.js"
import sql from "mssql"

export async function getRoles(req, res) {
  try {
    const pool = getPool()
    const result = await pool.request().query(`
        SELECT 
          id, name, description, created_at, updated_at
        FROM Roles
        ORDER BY created_at DESC
      `)

    res.json({
      success: true,
      data: result.recordset,
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error fetching roles",
      error: err.message,
    })
  }
}

export async function createRole(req, res) {
  try {
    const { name, description } = req.validated
    const roleId = uuidv4()
    const pool = getPool()

    await pool
      .request()
      .input("id", sql.NVarChar, roleId)
      .input("name", sql.NVarChar, name)
      .input("description", sql.NVarChar, description || null)
      .query(`
        INSERT INTO Roles (id, name, description)
        VALUES (@id, @name, @description)
      `)

    res.status(201).json({
      success: true,
      message: "Role created successfully",
      data: { id: roleId },
    })
  } catch (err) {
    if (err.message.includes("UNIQUE")) {
      return res.status(400).json({
        success: false,
        message: "Role name already exists",
      })
    }
    res.status(500).json({
      success: false,
      message: "Error creating role",
      error: err.message,
    })
  }
}

export async function updateRole(req, res) {
  try {
    const { id } = req.params
    const { name, description } = req.validated
    const pool = getPool()

    const fields = []
    const request = pool.request()

    request.input("id", sql.NVarChar, id)

    if (name !== undefined) {
      fields.push("name = @name")
      request.input("name", sql.NVarChar, name)
    }
    if (description !== undefined) {
      fields.push("description = @description")
      request.input("description", sql.NVarChar, description)
    }

    fields.push("updated_at = GETUTCDATE()")

    await request.query(`
      UPDATE Roles
      SET ${fields.join(", ")}
      WHERE id = @id
    `)

    res.json({
      success: true,
      message: "Role updated successfully",
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error updating role",
      error: err.message,
    })
  }
}

export async function deleteRole(req, res) {
  try {
    const { id } = req.params
    const pool = getPool()

    // Check if role is in use
    const result = await pool
      .request()
      .input("id", sql.NVarChar, id)
      .query(`SELECT COUNT(*) as count FROM Users WHERE role_id = @id`)

    if (result.recordset[0].count > 0) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete role that is assigned to users",
      })
    }

    await pool.request().input("id", sql.NVarChar, id).query(`DELETE FROM Roles WHERE id = @id`)

    res.json({
      success: true,
      message: "Role deleted successfully",
    })
  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error deleting role",
      error: err.message,
    })
  }
}
