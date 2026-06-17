# Piezo Harvest ⚡
### Interactive 3D Dual-Source Energy Harvesting Simulator

## 🎥 Demo
https://drive.google.com/file/d/1jix83IBtjlLXdPaK1ZART3IvaAAgLfQ4/view?usp=sharing


Piezo Harvest is a browser-based research simulator that visualizes how a smartphone case can harvest ambient energy from both **motion** and **heat**.

The project combines **piezoelectric harvesting**, **thermoelectric generation (TEG)**, **energy management**, and **supercapacitor storage** into an interactive 3D experience that makes complex energy systems easier to understand.

> Research and educational simulation. Values shown are illustrative and do not represent measurements from a physical product.

---

## ✨ Features

### 🔋 Dual-Source Energy Harvesting

* Piezoelectric energy from taps, vibrations, and device movement
* Thermoelectric energy from temperature differences
* Hybrid harvesting architecture

### 🎮 Interactive 3D Lab

* Real-time 3D smartphone case simulation
* Shake and tap interactions
* Live energy generation visualization
* Physics-based behavior using Rapier

### 📊 Live Telemetry

* Voltage output
* Harvested power
* Energy storage
* Mechanical strain
* Thermal contribution
* Real-time charts and analytics

### 📚 How It Works

* System architecture overview
* Component breakdowns
* Energy flow visualization
* Research-oriented explanations

---

## 🏗️ System Architecture

```text
Motion / Vibration
        │
        ▼
  Piezoelectric Pads
        │
        ▼

Temperature Gradient
        │
        ▼
      TEG Module
        │
        ▼

 Rectifier + Boost Converter
        │
        ▼

 Energy Management System
        │
        ▼

 Supercapacitor Storage
        │
        ▼

 USB-C Low-Power Output
```

---

## 🛠️ Tech Stack

* React
* TypeScript
* Vite
* Three.js
* React Three Fiber
* Rapier Physics
* Zustand
* Recharts

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

Build for production:

```bash
npm run build
npm run preview
```

---

## 📸 Screenshots

### Live Lab

<p float="left">
  <img src="one.png" width="250" />
  <img src="two.png" width="250" />
</p>

---

## 🔮 Future Improvements

* Advanced thermal modeling
* Improved piezoelectric simulation accuracy
* Real sensor integration
* Experiment export functionality
* Energy efficiency comparison modes

---

## 🎯 Learning Outcomes

This project explores:

* Energy harvesting systems
* Piezoelectric power generation
* Thermoelectric power generation
* Hybrid energy architectures
* Real-time simulation design
* Interactive scientific visualization
* 3D web development

---

## 👩‍💻 Author

**Sameeksha Kondi**

Engineering Student | Cybersecurity Enthusiast | Builder of Interactive Research Simulations
