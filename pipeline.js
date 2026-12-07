require("dotenv").config();
const cron = require("node-cron");
const mysql = require("mysql2/promise");

function validateStation(s) {
  return (
    s.latitude != null &&
    s.longitude != null &&
    s.latitude !== "" &&
    s.longitude !== ""
  );
}

function validateTemp(t) {
  return t >= -20 && t <= 50;
}

function idempotent(arr) {
  return [...new Set(arr)];
}

module.exports = { validateStation, validateTemp, idempotent };

const db = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: true,
};

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("fetch failed " + url);
  return res.json();
}

async function run() {
  try {
    const [bikes, weather] = await Promise.all([
      fetchJson("http://api.citybik.es/v2/networks/velib"),
      fetchJson(
        "https://api.open-meteo.com/v1/forecast?latitude=48.8566&longitude=2.3522&current_weather=true",
      ),
    ]);
    const temp = weather.current_weather.temperature;
    const conn = await mysql.createConnection(db);
    try {
      await conn.execute("INSERT INTO moovops_raw (payload) VALUES (?)", [
        JSON.stringify(bikes),
      ]);
      const stations = bikes.network.stations;
      for (const s of stations) {
        try {
          if (!s.free_bikes || s.free_bikes === 0) continue;
          if (!validateStation(s) || !validateTemp(temp)) continue;
          await conn.execute(
            "INSERT IGNORE INTO stations (id, name, lat, lon) VALUES (?,?,?,?)",
            [s.id, s.name, s.latitude, s.longitude],
          );
          await conn.execute(
            "INSERT INTO historique_dispo (id_station, velos_dispo, temperature_actuelle, date) VALUES (?,?,?,NOW())",
            [s.id, s.free_bikes, temp],
          );
        } catch (e) {
          console.error(e.message);
        }
      }
    } finally {
      await conn.end();
    }
  } catch (e) {
    console.error(e.message);
  }
}

if (require.main === module) {
  cron.schedule("*/10 * * * *", run);
  run();
}
