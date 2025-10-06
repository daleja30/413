const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Usuario demo
const DEMO_USER = { email: "demo@demo.com", password: "1234", name: "Usuario Demo" };

// Citas en memoria
let appointments = [
  { id: 1, doctor: "Dr. Pérez", datetime: "2025-10-07T10:00:00", status: "scheduled" },
  { id: 2, doctor: "Dra. Gómez", datetime: "2025-10-08T14:00:00", status: "scheduled" }
];

// Login simple
app.post("/login", (req, res) => {
  const { email, password } = req.body;
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    return res.json({ user: DEMO_USER });
  }
  res.status(401).json({ message: "Credenciales inválidas" });
});

// Obtener citas
app.get("/appointments", (req, res) => {
  res.json({ appointments });
});

// Cancelar cita
app.post("/appointments/:id/cancel", (req, res) => {
  const id = parseInt(req.params.id);
  appointments = appointments.map(a =>
    a.id === id ? { ...a, status: "cancelled" } : a
  );
  res.json({ message: "Cita cancelada" });
});

// Reagendar cita
app.post("/appointments/:id/reschedule", (req, res) => {
  const id = parseInt(req.params.id);
  const { datetime } = req.body;
  appointments = appointments.map(a =>
    a.id === id ? { ...a, datetime, status: "rescheduled" } : a
  );
  res.json({ message: "Cita reagendada" });
});

app.listen(4000, () => console.log("Backend corriendo en http://localhost:4000"));
