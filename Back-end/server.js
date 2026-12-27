require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const bcrypt = require("bcryptjs");

const PORT = Number(process.env.PORT) || 8081;
const ALLOWED_ORIGINS = (process.env.CORS_ORIGINS || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

const db = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "HotelBookingSystem",
  waitForConnections: true,
  connectionLimit: 10,
});

db.getConnection((error, connection) => {
  if (error) {
    console.error(
      `Database connection failed (${error.code}). Check DB_* values in Back-end/.env.`
    );
    return;
  }
  console.log("Connected to MySQL.");
  connection.release();
});

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({ origin: ALLOWED_ORIGINS, credentials: true }));

/**
 * Returns the logged-in user's id from the userId cookie or the user-id header.
 * Note: this is a course-project session, not real authentication.
 */
function get_logged_in_user_id(request) {
  return request.cookies.userId || request.get("user-id") || null;
}

/** Sends a database error as HTTP 500 without leaking SQL details to the client. */
function send_database_error(response, error, message = "Database error") {
  console.error(`${message}:`, error.code || error.message);
  return response.status(500).json({ message });
}

/** Runs a SELECT * on one table and sends the rows as JSON. */
function send_table(table_name) {
  return (request, response) => {
    db.query(`SELECT * FROM ${table_name}`, (error, rows) => {
      if (error) return send_database_error(response, error);
      return response.json(rows);
    });
  };
}

/**
 * Checks a login password. Supports bcrypt hashes and, for the original seed
 * data, plain-text values (those are upgraded to a hash on the next login).
 */
async function verify_password(stored_value, password) {
  if (!stored_value || !password) return { is_valid: false, needs_upgrade: false };
  if (stored_value.startsWith("$2")) {
    return { is_valid: await bcrypt.compare(password, stored_value), needs_upgrade: false };
  }
  return { is_valid: stored_value.trim() === password.trim(), needs_upgrade: true };
}

/** Records one login attempt in Login_Log; failures here never block the login. */
function log_login_attempt(user_id, status, ip_address) {
  const sql = "INSERT INTO Login_Log (UserID, LoginTime, LoginStatus, IPAddress) VALUES (?, ?, ?, ?)";
  db.query(sql, [user_id, new Date(), status, ip_address], (error) => {
    if (error) console.error("Could not write login log:", error.code);
  });
}

app.get("/", (request, response) => response.json("Hello from Backend"));

app.get("/hotel", send_table("Hotel"));
app.get("/image", send_table("image"));
app.get("/payments", send_table("payments"));
app.get("/booking", send_table("booking"));
app.get("/paymentMethod", send_table("paymentMethods"));

app.get("/user", (request, response) => {
  const user_id = get_logged_in_user_id(request);
  if (!user_id) return response.status(401).json({ error: "Unauthorized" });

  const sql = "SELECT UserID, Name, UserType, email, PhoneNumber, DateOfBirth, Address FROM user WHERE UserID = ?";
  db.query(sql, [user_id], (error, rows) => {
    if (error) return send_database_error(response, error);
    if (rows.length === 0) return response.status(404).json({ message: "User not found" });
    return response.json(rows);
  });
});

app.post("/login", (request, response) => {
  const email = String(request.body.email || "").trim();
  const password = String(request.body.password || "");
  if (!email || !password) {
    return response.status(400).json({ error: "Email and password are required" });
  }

  db.query("SELECT * FROM user WHERE email = ?", [email], async (error, rows) => {
    if (error) {
      log_login_attempt(null, "error", request.ip);
      return send_database_error(response, error);
    }
    const user = rows[0];
    if (!user) {
      log_login_attempt(null, "user_not_found", request.ip);
      return response.status(401).json({ error: "Invalid email or password" });
    }

    const { is_valid, needs_upgrade } = await verify_password(user.PasswordHash, password);
    if (!is_valid) {
      log_login_attempt(user.UserID, "invalid_password", request.ip);
      return response.status(401).json({ error: "Invalid email or password" });
    }

    if (needs_upgrade) {
      const hash = await bcrypt.hash(password, 10);
      db.query("UPDATE user SET PasswordHash = ? WHERE UserID = ?", [hash, user.UserID], (update_error) => {
        if (update_error) console.error("Could not upgrade password hash:", update_error.code);
      });
    }

    log_login_attempt(user.UserID, "success", request.ip);
    return response.json({ UserID: user.UserID, UserType: user.UserType, Email: user.email });
  });
});

app.post("/hotel", (request, response) => {
  const { name, address, city, country, rating, reviews, price, room, url1, url2, url3, url4, url5 } = request.body;
  if (!name || !city || !country) {
    return response.status(400).json({ message: "Name, city and country are required" });
  }

  const hotel_sql = "INSERT INTO Hotel (name, address, city, country, rating, reviews, price, room) VALUES (?, ?, ?, ?, ?, ?, ?, ?)";
  db.query(hotel_sql, [name, address, city, country, rating, reviews, price, room], (error, result) => {
    if (error) return send_database_error(response, error, "Failed to add hotel");

    const hotel_id = result.insertId;
    const image_sql = "INSERT INTO Image (HotelID, url1, url2, url3, url4, url5) VALUES (?, ?, ?, ?, ?, ?)";
    db.query(image_sql, [hotel_id, url1, url2, url3, url4, url5], (image_error) => {
      if (image_error) console.error("Hotel saved but images failed:", image_error.code);
      return response.status(201).json({
        HotelID: hotel_id, name, address, city, country, rating, reviews, price, room, Image: url1,
      });
    });
  });
});

app.put("/hotel/:id", (request, response) => {
  const hotel_id = request.params.id;
  const { name, address, city, country, rating, reviews, price, room, isAvailable } = request.body;
  const sql = `
    UPDATE hotel
    SET name = ?, address = ?, city = ?, country = ?, rating = ?, reviews = ?, price = ?, room = ?, isAvailable = ?
    WHERE HotelID = ?`;

  db.query(sql, [name, address, city, country, rating, reviews, price, room, isAvailable ?? 1, hotel_id], (error, result) => {
    if (error) return send_database_error(response, error, "Failed to update hotel");
    if (result.affectedRows === 0) return response.status(404).json({ message: "Hotel not found" });

    db.query("SELECT * FROM hotel WHERE HotelID = ?", [hotel_id], (select_error, rows) => {
      if (select_error) return send_database_error(response, select_error, "Failed to fetch updated hotel");
      return response.json(rows[0]);
    });
  });
});

app.delete("/hotel/:id", (request, response) => {
  const hotel_id = request.params.id;
  db.query("DELETE FROM Image WHERE HotelID = ?", [hotel_id], (image_error) => {
    if (image_error) return send_database_error(response, image_error, "Failed to delete hotel images");

    db.query("DELETE FROM Hotel WHERE HotelID = ?", [hotel_id], (error, result) => {
      if (error) return send_database_error(response, error, "Failed to delete hotel");
      if (result.affectedRows === 0) {
        return response.status(404).json({ message: `Hotel with ID ${hotel_id} not found` });
      }
      return response.json({ message: `Hotel with ID ${hotel_id} deleted` });
    });
  });
});

app.post("/paymentMethod", (request, response) => {
  const { UserID, HolderName, CardNumber, ExpirationDate, BillingAddress } = request.body;
  const card_digits = String(CardNumber || "").replace(/\D/g, "");
  if (!UserID || !HolderName || card_digits.length < 12) {
    return response.status(400).json({ message: "User, card holder and a valid card number are required" });
  }

  const sql = "INSERT INTO paymentmethods (UserID, HolderName, CardNumber, ExpirationDate, BillingAddress) VALUES (?, ?, ?, ?, ?)";
  db.query(sql, [UserID, HolderName, card_digits, ExpirationDate, BillingAddress], (error, result) => {
    if (error) return send_database_error(response, error, "Failed to add card");
    return response.status(201).json({
      PaymentMethodID: result.insertId, UserID, HolderName, CardNumber: card_digits, ExpirationDate, BillingAddress,
    });
  });
});

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
