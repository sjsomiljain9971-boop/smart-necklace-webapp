// AEGIS Smart Necklace Healthcare Application - Fixed Navigation JavaScript
// Complete healthcare ecosystem with AI, IoT, and emergency features

// Application data from provided JSON
const patientData = {
  patient: {
    name: "John Smith",
    age: 72,
    gender: "Male",
    medicalId: "AEGIS-2025-7834",
    riskProfile: "High Risk - Cardiac + Choking",
    emergencyContacts: [
      {
        name: "Sarah Smith",
        relation: "Daughter",
        phone: "+91-9876543210",
        priority: 1,
      },
      {
        name: "Dr. Michael Johnson",
        relation: "Cardiologist",
        phone: "+91-9123456789",
        priority: 2,
      },
      {
        name: "Mumbai Emergency Services",
        relation: "Hospital",
        phone: "112",
        priority: 3,
      },
    ],
    medications: [
      "Lisinopril 10mg - Morning",
      "Metformin 500mg - Twice daily",
      "Aspirin 81mg - Evening",
    ],
    conditions: [
      "Type 2 Diabetes",
      "Hypertension",
      "Previous MI (2019)",
      "Dysphagia Risk",
    ],
    allergies: ["Penicillin", "Shellfish"],
    bloodType: "A+",
    weight: "75 kg",
    height: "168 cm",
  },
  currentVitals: {
    heartRate: 78,
    bloodPressure: "132/84",
    spo2: 97,
    respirationRate: 16,
    bodyTemp: 36.8,
    activity: "Light Walking",
    stressLevel: 23,
    batteryLevel: 87,
    lastSync: "30 seconds ago",
    bleStatus: "Connected",
    signalStrength: 85,
    posture: "Standing Upright",
    throatVibration: 12,
  },
  realTimeData: {
    ecgWaveform: "Normal Sinus Rhythm",
    throatVibrationsPattern: "Normal Swallowing",
    accelerometerData: { x: 0.2, y: 0.1, z: 9.8 },
    postureAngle: { pitch: 5, roll: 2, yaw: 0 },
    emergencyStatus: "All Clear",
    locationGPS: { lat: 19.076, lng: 72.8777, address: "Mumbai, Maharashtra" },
  },
  healthMetrics: {
    dailyData: [
      { time: "06:00", heartRate: 65, spo2: 98, stress: 15, throatEvents: 0 },
      { time: "08:00", heartRate: 72, spo2: 97, stress: 20, throatEvents: 2 },
      { time: "10:00", heartRate: 78, spo2: 97, stress: 25, throatEvents: 1 },
      { time: "12:00", heartRate: 82, spo2: 96, stress: 30, throatEvents: 3 },
      { time: "14:00", heartRate: 75, spo2: 97, stress: 22, throatEvents: 1 },
      { time: "16:00", heartRate: 79, spo2: 97, stress: 28, throatEvents: 2 },
    ],
    weeklyData: [
      {
        day: "Monday",
        steps: 4200,
        sleep: 7.2,
        stress: 25,
        emergencies: 0,
        throatAlerts: 0,
      },
      {
        day: "Tuesday",
        steps: 3800,
        sleep: 6.8,
        stress: 30,
        emergencies: 0,
        throatAlerts: 1,
      },
      {
        day: "Wednesday",
        steps: 4500,
        sleep: 7.5,
        stress: 20,
        emergencies: 0,
        throatAlerts: 0,
      },
      {
        day: "Thursday",
        steps: 3600,
        sleep: 6.9,
        stress: 35,
        emergencies: 0,
        throatAlerts: 0,
      },
      {
        day: "Friday",
        steps: 4200,
        sleep: 7.8,
        stress: 22,
        throatEvents: 0,
        emergencies: 0,
      },
      {
        day: "Saturday",
        steps: 5100,
        sleep: 8.1,
        stress: 18,
        emergencies: 0,
        throatAlerts: 0,
      },
      {
        day: "Today",
        steps: 2900,
        sleep: 7.6,
        stress: 23,
        emergencies: 0,
        throatAlerts: 0,
      },
    ],
  },
  emergencyAlerts: [
    {
      type: "critical",
      event: "Choking Detected",
      timestamp: "Never",
      response: "Auto-called 112",
      resolved: "N/A",
    },
    {
      type: "warning",
      event: "Irregular Heart Rhythm",
      timestamp: "2 days ago",
      response: "Family Notified",
      resolved: "Yes",
    },
    {
      type: "info",
      event: "Fall Detected",
      timestamp: "1 week ago",
      response: "Patient Responded",
      resolved: "Yes",
    },
  ],
  aiInsights: [
    {
      type: "daily_summary",
      message:
        "Today your throat vibrations show normal swallowing patterns. ECG remains stable with occasional PACs. Posture was excellent - 85% upright time.",
    },
    {
      type: "prediction",
      message:
        "Based on 7-day pattern analysis, stress levels may increase tomorrow afternoon. Consider scheduling relaxation activities.",
    },
    {
      type: "recommendation",
      message:
        "Voice patterns suggest slight hoarseness. Consider throat care routine and adequate hydration.",
    },
  ],
  familyCircle: [
    {
      name: "Sarah (Daughter)",
      access: "Full",
      notifications: "All",
      lastViewed: "2 minutes ago",
    },
    {
      name: "Dr. Johnson",
      access: "Medical",
      notifications: "Critical Only",
      lastViewed: "1 hour ago",
    },
    {
      name: "Raj (Son)",
      access: "Summary",
      notifications: "Emergency Only",
      lastViewed: "1 day ago",
    },
  ],
  gamification: {
    currentScore: 8640,
    level: "Health Guardian",
    todayPoints: 120,
    achievements: ["7-Day Streak", "Perfect Posture Day", "Medication Master"],
    goals: [
      { name: "Daily Steps", current: 2900, target: 4000, percentage: 73 },
      { name: "Sleep Quality", current: 7.6, target: 8.0, percentage: 95 },
      {
        name: "Medication Compliance",
        current: 100,
        target: 100,
        percentage: 100,
      },
    ],
  },
  smartFeatures: {
    voiceHealth: {
      vocalStrain: "Low",
      speechClarity: 92,
      throatHealth: "Good",
      lastAnalysis: "10 minutes ago",
    },
    geofencing: {
      status: "Inside Safe Zone",
      safeZones: ["Home", "Hospital", "Pharmacy"],
      alerts: "Enabled",
    },
    smartHome: {
      connectedDevices: ["Alexa Echo", "Google Nest", "Samsung SmartThings"],
      autoAlerts: "Enabled",
    },
  },
};

// Global variables
let currentSection = "dashboard";
let charts = {};
let realTimeInterval;
let ecgAnimation;
let throatAnimation;
let currentTheme = "light";
let isMonitoringPaused = false;
let emergencyInProgress = false;

// Initialize application
document.addEventListener("DOMContentLoaded", function () {
  console.log("🛡️ AEGIS Smart Necklace Application Initializing...");
  initializeApp();
  startRealTimeUpdates();

  // Delay chart creation to ensure DOM is ready
  setTimeout(() => {
    createAllCharts();
    startAnimations();
  }, 500);

  // Add event listeners for navigation
  setupNavigation();

  console.log("✅ AEGIS Application Loaded Successfully");
});

// Setup Navigation Event Listeners
function setupNavigation() {
  // Add click event listeners to all navigation links
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const href = this.getAttribute("href");
      if (href && href.startsWith("#")) {
        const sectionId = href.substring(1);
        showSection(sectionId);
      }
    });
  });
}

// Initialize application
function initializeApp() {
  console.log("Initializing application data...");

  // Update patient info on dashboard
  updatePatientVitals();
  updateBatteryStatus();
  initializeDeviceStatus();

  // Show dashboard by default
  showSection("dashboard");

  // Initialize emergency system
  initializeEmergencySystem();

  // Initialize voice health monitoring
  initializeVoiceHealthMonitoring();

  // Initialize smart home features
  initializeSmartHomeFeatures();
}

// Fixed Navigation Functions
function showSection(sectionId) {
  console.log("Navigating to section:", sectionId);

  // Hide all sections first
  const sections = document.querySelectorAll(".content-section");
  sections.forEach((section) => {
    section.classList.remove("active");
    section.style.display = "none";
  });

  // Show selected section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.style.display = "block";
    targetSection.classList.add("active");
    console.log("✅ Section shown:", sectionId);
  } else {
    console.error("❌ Section not found:", sectionId);
    // Fallback to dashboard
    const dashboardSection = document.getElementById("dashboard");
    if (dashboardSection) {
      dashboardSection.style.display = "block";
      dashboardSection.classList.add("active");
      sectionId = "dashboard";
    }
    return;
  }

  // Update navigation active states
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.classList.remove("active");
    const href = link.getAttribute("href");
    if (href === "#" + sectionId) {
      link.classList.add("active");
    }
  });

  currentSection = sectionId;

  // Refresh content for current section
  setTimeout(() => {
    refreshSectionContent(sectionId);
  }, 100);

  console.log("🔄 Current section updated to:", currentSection);
}

// Refresh content based on current section
function refreshSectionContent(sectionId) {
  switch (sectionId) {
    case "dashboard":
      updatePatientVitals();
      if (charts.throatVibrations) simulateThroatVibrations();
      break;
    case "monitoring":
      if (charts.sensorFusion) updateSensorFusionChart();
      simulateECG();
      break;
    case "analytics":
      if (charts.healthTrends) updateHealthTrendsChart();
      if (charts.hrv) updateHRVChart();
      break;
    case "emergency":
      updateEmergencyStatus();
      break;
    case "ai":
      updateVoiceHealthDisplay();
      break;
  }

  // Resize all charts
  setTimeout(() => {
    Object.values(charts).forEach((chart) => {
      if (chart && typeof chart.resize === "function") {
        chart.resize();
      }
    });
  }, 200);
}

// Update Patient Vitals
function updatePatientVitals() {
  // Update current vitals display with safer DOM selection
  try {
    const heartRateElements = document.querySelectorAll(
      '[data-vital="heartRate"]'
    );
    heartRateElements.forEach((el) => {
      if (el) el.textContent = patientData.currentVitals.heartRate;
    });

    // Update other vitals safely
    updateVitalDisplay("spo2", patientData.currentVitals.spo2 + " %");
    updateVitalDisplay(
      "throatVibration",
      patientData.currentVitals.throatVibration + " Hz"
    );
    updateVitalDisplay("posture", patientData.currentVitals.posture);
    updateVitalDisplay("activity", patientData.currentVitals.activity);
    updateVitalDisplay(
      "stressLevel",
      getStressLevelText(patientData.currentVitals.stressLevel)
    );
  } catch (error) {
    console.error("Error updating vitals:", error);
  }
}

function updateVitalDisplay(vitalName, value) {
  const elements = document.querySelectorAll(`[data-vital="${vitalName}"]`);
  elements.forEach((el) => {
    if (el) el.textContent = value;
  });
}

function getStressLevelText(stressLevel) {
  if (stressLevel < 30) return "Low";
  if (stressLevel < 60) return "Moderate";
  return "High";
}

// Battery Status Update
function updateBatteryStatus() {
  const batteryLevel = patientData.currentVitals.batteryLevel;
  const batteryElements = document.querySelectorAll(".battery-indicator");
  batteryElements.forEach((el) => {
    if (el) el.textContent = `🔋 ${batteryLevel}%`;
  });
}

// Device Status Initialization
function initializeDeviceStatus() {
  const statusElements = document.querySelectorAll(".device-status");
  statusElements.forEach((el) => {
    if (el) {
      el.innerHTML = `
                <span class="status-dot online"></span>
                <span>Necklace Connected</span>
            `;
    }
  });
}

// Emergency Status Update
function updateEmergencyStatus() {
  console.log("Updating emergency status display");
  // Update emergency section specific content
}

// Create All Charts
function createAllCharts() {
  console.log("Creating all charts...");

  try {
    createHealthTrendsChart();
    createSensorFusionChart();
    createHRVChart();
    console.log("All charts created successfully");
  } catch (error) {
    console.error("Error creating charts:", error);
  }
}

// Health Trends Chart
function createHealthTrendsChart() {
  const ctx = document.getElementById("healthTrendsChart");
  if (!ctx) return;

  try {
    charts.healthTrends = new Chart(ctx, {
      type: "line",
      data: {
        labels: patientData.healthMetrics.weeklyData.map((d) =>
          d.day.substring(0, 3)
        ),
        datasets: [
          {
            label: "Heart Rate (BPM)",
            data: patientData.healthMetrics.dailyData.map((d) => d.heartRate),
            borderColor: "#1FB8CD",
            backgroundColor: "rgba(31, 184, 205, 0.1)",
            fill: false,
            tension: 0.4,
          },
          {
            label: "SpO2 (%)",
            data: patientData.healthMetrics.dailyData.map((d) => d.spo2),
            borderColor: "#FFC185",
            backgroundColor: "rgba(255, 193, 133, 0.1)",
            fill: false,
            tension: 0.4,
          },
          {
            label: "Stress Level",
            data: patientData.healthMetrics.dailyData.map((d) => d.stress),
            borderColor: "#B4413C",
            backgroundColor: "rgba(180, 65, 60, 0.1)",
            fill: false,
            tension: 0.4,
          },
          {
            label: "Throat Events",
            data: patientData.healthMetrics.dailyData.map(
              (d) => d.throatEvents
            ),
            borderColor: "#5D878F",
            backgroundColor: "rgba(93, 135, 143, 0.1)",
            fill: false,
            tension: 0.4,
            type: "bar",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: "index",
          intersect: false,
        },
        plugins: {
          title: {
            display: true,
            text: "Comprehensive Health Metrics Over Time",
          },
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: "Time",
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: "Values",
            },
          },
        },
      },
    });
    console.log("✅ Health trends chart created");
  } catch (error) {
    console.error("❌ Error creating health trends chart:", error);
  }
}

// Sensor Fusion Chart
function createSensorFusionChart() {
  const ctx = document.getElementById("sensorFusionChart");
  if (!ctx) return;

  try {
    // Generate sample fusion data
    const timeLabels = Array.from({ length: 50 }, (_, i) => `${i}s`);
    const ecgData = Array.from(
      { length: 50 },
      () => Math.sin(Date.now() / 1000) * 30 + Math.random() * 10 + 70
    );
    const piezoData = Array.from(
      { length: 50 },
      () => Math.sin(Date.now() / 800) * 15 + Math.random() * 5 + 12
    );
    const accelData = Array.from(
      { length: 50 },
      () => Math.sin(Date.now() / 1200) * 2 + Math.random() * 1 + 9.8
    );

    charts.sensorFusion = new Chart(ctx, {
      type: "line",
      data: {
        labels: timeLabels,
        datasets: [
          {
            label: "ECG Signal (normalized)",
            data: ecgData,
            borderColor: "#1FB8CD",
            backgroundColor: "rgba(31, 184, 205, 0.1)",
            fill: false,
            tension: 0.3,
          },
          {
            label: "Piezo Vibrations (Hz)",
            data: piezoData,
            borderColor: "#FFC185",
            backgroundColor: "rgba(255, 193, 133, 0.1)",
            fill: false,
            tension: 0.3,
          },
          {
            label: "Accelerometer Z-axis (g)",
            data: accelData,
            borderColor: "#B4413C",
            backgroundColor: "rgba(180, 65, 60, 0.1)",
            fill: false,
            tension: 0.3,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: {
          duration: 0, // Disable for real-time feel
        },
        plugins: {
          title: {
            display: true,
            text: "Real-Time Multi-Sensor Data Fusion",
          },
          legend: {
            display: false, // Using custom legend
          },
        },
        scales: {
          x: {
            display: true,
            title: {
              display: true,
              text: "Time (seconds)",
            },
          },
          y: {
            display: true,
            title: {
              display: true,
              text: "Sensor Values",
            },
          },
        },
      },
    });
    console.log("✅ Sensor fusion chart created");
  } catch (error) {
    console.error("❌ Error creating sensor fusion chart:", error);
  }
}

// HRV Chart
function createHRVChart() {
  const ctx = document.getElementById("hrvChart");
  if (!ctx) return;

  try {
    // Generate HRV data
    const timeLabels = Array.from({ length: 20 }, (_, i) => `${i + 1}min`);
    const hrvData = Array.from({ length: 20 }, () => 40 + Math.random() * 20);

    charts.hrv = new Chart(ctx, {
      type: "line",
      data: {
        labels: timeLabels,
        datasets: [
          {
            label: "HRV (RMSSD)",
            data: hrvData,
            borderColor: "#5D878F",
            backgroundColor: "rgba(93, 135, 143, 0.2)",
            fill: true,
            tension: 0.4,
            pointBackgroundColor: "#5D878F",
            pointBorderColor: "#5D878F",
            pointRadius: 4,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: "top",
          },
        },
        scales: {
          y: {
            beginAtZero: false,
            min: 20,
            max: 80,
            title: {
              display: true,
              text: "HRV (ms)",
            },
          },
        },
      },
    });
    console.log("✅ HRV chart created");
  } catch (error) {
    console.error("❌ Error creating HRV chart:", error);
  }
}

// Start Animations
function startAnimations() {
  if (currentSection === "dashboard") {
    simulateThroatVibrations();
  }
  if (currentSection === "monitoring") {
    simulateECG();
  }
}

// ECG Simulation
function simulateECG() {
  const canvas = document.getElementById("ecgCanvas");
  if (!canvas) return;

  console.log("Starting ECG simulation");
  const ctx = canvas.getContext("2d");
  let x = 0;
  let isRunning = true;

  function drawECG() {
    if (!isRunning || currentSection !== "monitoring" || isMonitoringPaused)
      return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = "rgba(128, 128, 128, 0.2)";
    ctx.lineWidth = 0.5;
    for (let i = 0; i < canvas.width; i += 20) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i < canvas.height; i += 20) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw ECG waveform
    ctx.strokeStyle = "#1FB8CD";
    ctx.lineWidth = 3;
    ctx.beginPath();

    const centerY = canvas.height / 2;
    const heartRate = patientData.currentVitals.heartRate;
    const frequency = 0.02 * (heartRate / 75);

    for (let i = 0; i < canvas.width; i++) {
      const adjustedX = (i + x) * frequency;
      let y = centerY;

      const heartbeatCycle = adjustedX % (Math.PI * 8);

      if (heartbeatCycle > 2 && heartbeatCycle < 3) {
        // P wave
        y += Math.sin((heartbeatCycle - 2) * 6) * 20;
      } else if (heartbeatCycle > 4 && heartbeatCycle < 5.5) {
        // QRS complex
        if (heartbeatCycle < 4.3) {
          y -= (heartbeatCycle - 4) * 100; // Q
        } else if (heartbeatCycle < 4.7) {
          y += (heartbeatCycle - 4.3) * 250; // R
        } else {
          y -= (heartbeatCycle - 4.7) * 120; // S
        }
      } else if (heartbeatCycle > 6 && heartbeatCycle < 7.5) {
        // T wave
        y += Math.sin((heartbeatCycle - 6) * 4) * 30;
      }

      if (i === 0) {
        ctx.moveTo(i, y);
      } else {
        ctx.lineTo(i, y);
      }
    }

    ctx.stroke();
    x += 3;

    if (x > 400) x = 0;

    requestAnimationFrame(drawECG);
  }

  if (ecgAnimation) {
    isRunning = false;
  }

  setTimeout(drawECG, 100);
}

// Throat Vibrations Simulation
function simulateThroatVibrations() {
  const canvas = document.getElementById("throatVibrationsCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  let x = 0;
  let isRunning = true;

  function drawThroatWave() {
    if (!isRunning || currentSection !== "dashboard") return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw throat vibration pattern
    ctx.strokeStyle = "#FFC185";
    ctx.lineWidth = 2;
    ctx.beginPath();

    const centerY = canvas.height / 2;
    const frequency = 0.02;

    for (let i = 0; i < canvas.width; i++) {
      const adjustedX = (i + x) * frequency;
      let y =
        centerY +
        Math.sin(adjustedX * patientData.currentVitals.throatVibration) * 15;

      // Add swallowing pattern occasionally
      if (adjustedX % 100 < 10) {
        y += Math.sin(adjustedX * 2) * 25;
      }

      if (i === 0) {
        ctx.moveTo(i, y);
      } else {
        ctx.lineTo(i, y);
      }
    }

    ctx.stroke();
    x += 2;

    if (x > 300) x = 0;

    requestAnimationFrame(drawThroatWave);
  }

  if (throatAnimation) {
    isRunning = false;
  }

  setTimeout(drawThroatWave, 100);
}

// Real-time Updates
function startRealTimeUpdates() {
  realTimeInterval = setInterval(() => {
    if (!isMonitoringPaused) {
      updateRealTimeVitals();
      updateSensorFusionChart();
      updateBatteryDrain();
      simulateHealthEvents();
    }
  }, 5000); // Update every 5 seconds
}

function updateRealTimeVitals() {
  // Simulate realistic vital sign variations
  const currentHR = patientData.currentVitals.heartRate;
  const variation = Math.floor(Math.random() * 6) - 3; // ±3 BPM variation
  patientData.currentVitals.heartRate = Math.max(
    60,
    Math.min(100, currentHR + variation)
  );

  // Update SpO2 slightly
  if (Math.random() < 0.3) {
    patientData.currentVitals.spo2 = Math.max(
      95,
      Math.min(
        100,
        patientData.currentVitals.spo2 + (Math.random() < 0.5 ? -1 : 1)
      )
    );
  }

  // Update throat vibrations
  patientData.currentVitals.throatVibration = 10 + Math.random() * 5;

  // Update stress level gradually
  if (Math.random() < 0.2) {
    patientData.currentVitals.stressLevel = Math.max(
      10,
      Math.min(
        50,
        patientData.currentVitals.stressLevel + (Math.random() < 0.5 ? -2 : 2)
      )
    );
  }

  updatePatientVitals();
}

function updateSensorFusionChart() {
  if (charts.sensorFusion && currentSection === "monitoring") {
    const chart = charts.sensorFusion;

    // Add new data points
    chart.data.datasets[0].data.push(patientData.currentVitals.heartRate);
    chart.data.datasets[1].data.push(patientData.currentVitals.throatVibration);
    chart.data.datasets[2].data.push(9.8 + Math.random() * 0.4 - 0.2);

    // Remove old data points
    chart.data.datasets.forEach((dataset) => {
      if (dataset.data.length > 50) {
        dataset.data.shift();
      }
    });

    chart.update("none");
  }
}

function updateBatteryDrain() {
  // Simulate realistic battery drain
  if (Math.random() < 0.1 && patientData.currentVitals.batteryLevel > 15) {
    patientData.currentVitals.batteryLevel -= 1;
    updateBatteryStatus();

    // Battery warning
    if (patientData.currentVitals.batteryLevel === 20) {
      showNotification(
        "🔋 Battery Low",
        "Necklace battery at 20%. Please charge soon.",
        "warning"
      );
    }
  }
}

function simulateHealthEvents() {
  // Randomly generate health events (very rarely)
  if (Math.random() < 0.01) {
    // 1% chance every 5 seconds = very rare
    const events = [
      {
        type: "info",
        message: "Posture adjustment detected - good job!",
        severity: "low",
      },
      {
        type: "info",
        message: "Deep breathing pattern observed",
        severity: "low",
      },
      {
        type: "warning",
        message: "Slight increase in stress level detected",
        severity: "medium",
      },
    ];

    const randomEvent = events[Math.floor(Math.random() * events.length)];
    showNotification("Health Update", randomEvent.message, randomEvent.type);
  }
}

// Emergency System
function initializeEmergencySystem() {
  console.log("Emergency system initialized and monitoring...");

  // Monitor for emergency conditions
  setInterval(() => {
    checkEmergencyConditions();
  }, 2000);
}

function checkEmergencyConditions() {
  if (emergencyInProgress) return;

  const heartRate = patientData.currentVitals.heartRate;
  const throatVibration = patientData.currentVitals.throatVibration;

  // Simulate emergency detection (very rare)
  if (Math.random() < 0.0001) {
    // 0.01% chance - extremely rare
    if (heartRate > 120) {
      triggerEmergency(
        "cardiac",
        "Tachycardia detected (HR: " + heartRate + " BPM)"
      );
    } else if (throatVibration > 25) {
      triggerEmergency("choking", "Abnormal throat vibration pattern detected");
    }
  }
}

function triggerEmergency(type, customMessage = null) {
  emergencyInProgress = true;

  let message = "";
  let location = patientData.realTimeData.locationGPS.address;

  switch (type) {
    case "choking":
      message =
        customMessage ||
        "CHOKING DETECTED! Abnormal throat vibration patterns indicate possible airway obstruction.";
      break;
    case "cardiac":
      message =
        customMessage ||
        "CARDIAC EVENT DETECTED! Abnormal heart rhythm requires immediate attention.";
      break;
    case "medical":
      message =
        "MEDICAL EMERGENCY! Patient has requested immediate medical assistance.";
      break;
    case "general":
      message = "SOS ALERT! Patient has activated emergency help request.";
      break;
  }

  showEmergencyModal(message, location);

  // Auto-call simulation after 10 seconds if not acknowledged
  setTimeout(() => {
    if (emergencyInProgress) {
      console.log("Auto-calling emergency services...");
      // In real app, this would trigger actual emergency call
    }
  }, 10000);
}

function triggerSOS() {
  triggerEmergency("general");
}

function showEmergencyModal(message, location = null) {
  const modal = document.getElementById("emergencyModal");
  const messageEl = document.getElementById("emergencyMessage");
  const locationEl = document.getElementById("emergencyLocation");

  if (modal && messageEl) {
    messageEl.textContent = message;
    if (locationEl && location) {
      locationEl.textContent = location;
    }
    modal.classList.remove("hidden");

    // Play emergency sound (in real app)
    console.log("🚨 EMERGENCY ALERT: " + message);
  }
}

function closeEmergencyModal() {
  const modal = document.getElementById("emergencyModal");
  if (modal) {
    modal.classList.add("hidden");
    emergencyInProgress = false;
  }
}

function callEmergency() {
  const messages = [
    "🚨 EMERGENCY CALL INITIATED\n\n📞 Calling Mumbai Emergency Services (112)...\n📍 Location: Mumbai, Maharashtra\n⏰ ETA: 8-12 minutes\n🏥 Nearest Hospital: Lilavati Hospital\n📊 Medical data transmitted automatically",
    "🚨 AMBULANCE DISPATCHED\n\n✅ Emergency services contacted\n✅ Medical history shared\n✅ Current vitals transmitted\n✅ Family members notified\n\n🚑 Ambulance en route\n📞 Stay on line with operator",
  ];

  alert(messages[Math.floor(Math.random() * messages.length)]);
  closeEmergencyModal();
}

function notifyContacts() {
  alert(
    "📱 EMERGENCY CONTACTS NOTIFIED\n\n✅ Sarah Smith (Daughter) - SMS sent + Call initiated\n✅ Dr. Michael Johnson - Critical alert sent\n✅ Raj Smith - Emergency notification sent\n\n📍 Location shared with all contacts\n📊 Real-time health data access granted\n⏰ Response expected within 2-5 minutes"
  );
  closeEmergencyModal();
}

function acknowledgeAlert() {
  alert(
    "✅ EMERGENCY ALERT ACKNOWLEDGED\n\nEmergency status reset to normal.\nContinuous monitoring resumed.\n\n📝 False alarm logged in medical record\n👨‍⚕️ Doctor will be notified of incident"
  );
  closeEmergencyModal();
}

// Voice Health Monitoring
function initializeVoiceHealthMonitoring() {
  console.log("Voice health monitoring system active...");

  // Simulate voice analysis updates
  setInterval(() => {
    if (Math.random() < 0.1) {
      updateVoiceHealthMetrics();
    }
  }, 10000);
}

function updateVoiceHealthMetrics() {
  // Simulate voice health changes
  patientData.smartFeatures.voiceHealth.speechClarity = Math.max(
    85,
    Math.min(
      98,
      patientData.smartFeatures.voiceHealth.speechClarity +
        (Math.random() < 0.5 ? -1 : 1)
    )
  );

  // Update UI if on AI section
  if (currentSection === "ai") {
    updateVoiceHealthDisplay();
  }
}

function updateVoiceHealthDisplay() {
  // Update voice health metrics in AI section
  try {
    const clarityEl = document.querySelector(".voice-metric .progress");
    if (clarityEl) {
      const clarity = patientData.smartFeatures.voiceHealth.speechClarity;
      clarityEl.style.width = clarity + "%";
    }
  } catch (error) {
    console.error("Error updating voice health display:", error);
  }
}

// Smart Home Features
function initializeSmartHomeFeatures() {
  console.log("Smart home integration active...");

  // Monitor smart device status
  setInterval(() => {
    updateSmartDeviceStatus();
  }, 30000); // Check every 30 seconds
}

function updateSmartDeviceStatus() {
  // Simulate smart device connectivity checks
  if (Math.random() < 0.05) {
    console.log("Smart device status check completed");
  }
}

// Update chart functions
function updateHealthTrendsChart() {
  if (!charts.healthTrends) return;

  // Simulate data update for different time ranges
  const chart = charts.healthTrends;
  chart.update();
}

function updateHRVChart() {
  if (!charts.hrv) return;

  // Update HRV chart with new data
  const chart = charts.hrv;
  chart.update();
}

// Utility Functions with improved error handling
function syncDevice() {
  try {
    const button = event.target;
    const originalText = button.textContent;
    button.textContent = "🔄 Syncing...";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
      patientData.currentVitals.lastSync = "Just now";

      alert(
        "✅ DEVICE SYNC COMPLETE\n\n📡 All sensors synchronized\n💾 Health data uploaded to cloud\n🔋 Battery: " +
          patientData.currentVitals.batteryLevel +
          "%\n📊 2,847 new data points processed\n🤖 AI analysis updated\n⏱️ Next auto-sync: 15 minutes"
      );

      showNotification(
        "Sync Complete",
        "All health data synchronized successfully",
        "success"
      );
    }, 2000);
  } catch (error) {
    console.error("Error in syncDevice:", error);
  }
}

function generateReport() {
  alert(
    "📄 COMPREHENSIVE HEALTH REPORT GENERATED\n\n✅ 7-day vital signs analysis\n✅ Throat health assessment\n✅ Voice pattern analysis\n✅ Emergency event log\n✅ Medication compliance: 100%\n✅ Sleep quality score: 85/100\n✅ AI health predictions\n✅ Risk assessment updated\n\n📧 Report sent to Dr. Michael Johnson\n💾 Available for family download\n📊 Insurance data updated"
  );
}

function generateDetailedReport() {
  alert(
    "📊 DETAILED ANALYTICS REPORT\n\n📈 Comprehensive Analysis Includes:\n• Multi-sensor data fusion patterns\n• Heart rate variability trends\n• Throat vibration analysis\n• Voice health progression\n• Sleep pattern optimization\n• Stress level correlations\n• Emergency response efficiency\n\n🤖 AI-powered insights and predictions\n📧 Professional medical report generated\n💾 Download available in PDF/CSV format"
  );
}

function callDoctor() {
  alert(
    "📞 CALLING DR. MICHAEL JOHNSON\n\n✅ Cardiologist contact initiated\n📊 Current vitals shared automatically\n📋 Recent health summary prepared\n🔄 Real-time data access granted\n\n⏰ Dr. Johnson typically responds within 30 minutes\n📱 Telemedicine session can be started if needed\n🏥 Appointment scheduling available"
  );
}

function medicationReminder() {
  alert(
    "💊 SMART MEDICATION ASSISTANT\n\n⏰ Next Medication: Lisinopril 10mg\n🕐 Due in: 2h 15m\n💧 Take with full glass of water\n🍽️ Best taken with breakfast\n\n✅ Current compliance: 100% (Perfect!)\n📱 Family notified of perfect adherence\n🤖 AI recommends maintaining current schedule\n⏰ Smart reminder will alert 15 minutes before"
  );
}

function pauseMonitoring() {
  try {
    const button = event.target;

    if (isMonitoringPaused) {
      isMonitoringPaused = false;
      button.textContent = "⏸️ Pause";
      button.classList.remove("btn--primary");
      button.classList.add("btn--outline");
      showNotification(
        "Monitoring Resumed",
        "Real-time health monitoring is active",
        "success"
      );
    } else {
      isMonitoringPaused = true;
      button.textContent = "▶️ Resume";
      button.classList.remove("btn--outline");
      button.classList.add("btn--primary");
      showNotification(
        "Monitoring Paused",
        "Real-time updates temporarily disabled",
        "warning"
      );
    }
  } catch (error) {
    console.error("Error in pauseMonitoring:", error);
  }
}

function exportData() {
  alert(
    "📤 EXPORTING MONITORING DATA\n\n📊 Data Export Includes:\n• Real-time ECG waveforms (last 24h)\n• Throat vibration patterns\n• Multi-sensor fusion data\n• Emergency detection logs\n• Voice health metrics\n\n📁 Format: Medical-grade CSV + JSON\n🔒 HIPAA-compliant encryption\n📧 Secure download link sent to registered email\n⏱️ Export will be ready in 2-3 minutes"
  );
}

// Notification System
function showNotification(title, message, type = "info") {
  console.log(`📢 ${type.toUpperCase()}: ${title} - ${message}`);

  // In a real app, this would show a toast notification
  // For demo, we'll log to console and could show a brief UI notification
}

// Theme Toggle
function toggleTheme() {
  try {
    const body = document.body;
    const button = document.querySelector('[onclick="toggleTheme()"]');

    if (body.getAttribute("data-color-scheme") === "dark") {
      body.setAttribute("data-color-scheme", "light");
      if (button) button.textContent = "🌙 Dark Mode";
      currentTheme = "light";
    } else {
      body.setAttribute("data-color-scheme", "dark");
      if (button) button.textContent = "☀️ Light Mode";
      currentTheme = "dark";
    }

    // Update chart colors for theme
    setTimeout(() => {
      Object.values(charts).forEach((chart) => {
        if (chart && chart.update) {
          chart.update();
        }
      });
    }, 100);

    showNotification(
      "Theme Changed",
      `Switched to ${currentTheme} mode`,
      "info"
    );
  } catch (error) {
    console.error("Error toggling theme:", error);
  }
}

// Additional utility functions (shortened for space)
function inviteFamily() {
  alert(
    "👨‍👩‍👧‍👦 INVITE FAMILY MEMBER\n\nFamily invitation features:\n✅ Secure access link generation\n✅ Customizable permission levels\n✅ Real-time health sharing options\n✅ Emergency notification settings\n\n📧 Invitation sent via email/SMS\n🔐 Two-factor authentication required\n👥 Up to 5 family members supported\n📱 Mobile app download included"
  );
}

function scheduleAppointment() {
  alert(
    "📅 SCHEDULE MEDICAL APPOINTMENT\n\n🏥 Available Options:\n• Dr. Michael Johnson (Cardiologist)\n• General Practitioner\n• Emergency consultation\n• Telemedicine session\n\n📊 Health data automatically shared\n⏰ Next available: Tomorrow 2:00 PM\n📱 Video call or in-person options\n🔔 Appointment reminders included"
  );
}

function exportMedicalData() {
  alert(
    "📄 MEDICAL DATA EXPORT\n\n🏥 Professional Medical Report:\n• Complete patient history\n• 30-day vital sign trends\n• Emergency event analysis\n• Medication compliance report\n• AI health assessment\n• Voice/throat health analysis\n\n📋 Format: Medical PDF + structured data\n🔒 Encrypted and HIPAA-compliant\n📧 Direct delivery to healthcare provider"
  );
}

function exportCSV() {
  alert(
    "📈 CSV DATA EXPORT\n\n📊 Structured Data Includes:\n• Time-series vital signs\n• Sensor measurements\n• Emergency events\n• Medication logs\n• Sleep/activity data\n• Voice metrics\n\n📁 Raw data for analysis\n🔢 Excel/analytics tool compatible\n⚡ Download ready in 30 seconds"
  );
}

function refreshAIAnalysis() {
  try {
    const button = event.target;
    button.textContent = "🔄 Analyzing...";
    button.disabled = true;

    setTimeout(() => {
      button.textContent = "🔄 Refresh Analysis";
      button.disabled = false;

      alert(
        "🤖 AI ANALYSIS REFRESHED\n\n✅ Latest health data processed\n✅ Pattern recognition updated\n✅ Risk assessment recalculated\n✅ Predictions refined\n✅ Voice health analysis updated\n\n📈 New insights available\n🔮 Prediction accuracy: 94%\n⏰ Next auto-update: 6 hours"
      );

      showNotification(
        "AI Analysis Complete",
        "Health insights updated with latest data",
        "success"
      );
    }, 3000);
  } catch (error) {
    console.error("Error refreshing AI analysis:", error);
  }
}

function acknowledgeNextMed() {
  alert(
    "✅ MEDICATION ACKNOWLEDGED\n\nLisinopril 10mg marked as taken\n⏰ Next dose: Tomorrow 8:00 AM\n📊 Compliance score: Perfect 100%\n\n👨‍👩‍👧‍👦 Family notified of adherence\n🤖 AI tracks medication effectiveness\n📈 Blood pressure trends updated"
  );
}

function snoozeMedication() {
  alert(
    "⏰ MEDICATION REMINDER SNOOZED\n\nReminder delayed by 15 minutes\n⏰ New alert time: 2:30 PM\n📱 Push notification scheduled\n\n⚠️ Maximum 3 snoozes per medication\n👨‍⚕️ Doctor notified if repeatedly delayed\n🤖 AI adjusts optimal timing suggestions"
  );
}

function addSmartDevice() {
  alert(
    "➕ ADD SMART HOME DEVICE\n\n🏠 Supported Devices:\n• Amazon Alexa (Echo, Dot, Show)\n• Google Nest (Hub, Mini, Audio)\n• Samsung SmartThings\n• Philips Hue Lights\n• Smart Door Locks\n\n🔧 Auto-discovery mode activated\n📱 Device pairing instructions sent\n⚙️ Emergency automation setup included"
  );
}

function editProfile() {
  alert(
    "✏️ EDIT PATIENT PROFILE\n\n📝 Editable Information:\n• Emergency contacts\n• Medical conditions\n• Current medications\n• Allergies and sensitivities\n• Healthcare provider details\n• Emergency preferences\n\n🔐 Changes require verification\n👨‍⚕️ Doctor approval for medical updates\n📧 Family notified of profile changes"
  );
}

function changeTimeRange(range) {
  console.log("Changing analytics time range to:", range);

  // Update chart data based on selected range
  if (charts.healthTrends) {
    updateHealthTrendsChart();
  }

  showNotification(
    "Time Range Updated",
    `Analytics showing data for ${range}`,
    "info"
  );
}

// Keyboard Shortcuts
document.addEventListener("keydown", function (e) {
  if (e.ctrlKey || e.metaKey) {
    switch (e.key) {
      case "1":
        e.preventDefault();
        showSection("dashboard");
        break;
      case "2":
        e.preventDefault();
        showSection("monitoring");
        break;
      case "3":
        e.preventDefault();
        showSection("emergency");
        break;
      case "4":
        e.preventDefault();
        showSection("analytics");
        break;
      case "5":
        e.preventDefault();
        showSection("family");
        break;
      case "e":
        e.preventDefault();
        showSection("emergency");
        break;
      case "s":
        e.preventDefault();
        syncDevice();
        break;
    }
  }

  // Emergency shortcut (Escape key for SOS)
  if (e.key === "Escape" && e.shiftKey) {
    e.preventDefault();
    triggerSOS();
  }
});

// Handle window resize for charts
window.addEventListener("resize", function () {
  setTimeout(() => {
    Object.values(charts).forEach((chart) => {
      if (chart && typeof chart.resize === "function") {
        chart.resize();
      }
    });
  }, 100);
});

// Error handling
window.addEventListener("error", function (e) {
  console.error("Application error:", e.error);
  showNotification(
    "System Error",
    "Application error detected. Monitoring continues.",
    "error"
  );
});

// Cleanup on page unload
window.addEventListener("beforeunload", function () {
  if (realTimeInterval) {
    clearInterval(realTimeInterval);
  }
});

// Initialize accessibility features
function initAccessibility() {
  try {
    // Add ARIA labels
    document.querySelectorAll("button").forEach((button) => {
      if (!button.getAttribute("aria-label") && button.textContent) {
        button.setAttribute("aria-label", button.textContent.trim());
      }
    });

    // Add keyboard navigation for cards
    document.querySelectorAll(".card").forEach((card, index) => {
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "article");
    });

    // High contrast detection
    if (window.matchMedia("(prefers-contrast: high)").matches) {
      document.body.classList.add("high-contrast");
    }

    // Reduced motion detection
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("reduced-motion");
    }
  } catch (error) {
    console.error("Error initializing accessibility:", error);
  }
}

// Call accessibility initialization
document.addEventListener("DOMContentLoaded", initAccessibility);

console.log("🛡️ AEGIS Smart Necklace Application Ready");
console.log("👤 Patient:", patientData.patient.name);
console.log("🔋 Battery:", patientData.currentVitals.batteryLevel + "%");
console.log("📊 Monitoring: Active");
console.log("🚨 Emergency System: Online");
console.log("🤖 AI Analysis: Ready");
console.log("🏠 Smart Home: Connected");
console.log("👨‍👩‍👧‍👦 Family Circle: Active");

// Demo mode - show welcome message
setTimeout(() => {
  if (currentSection === "dashboard") {
    showNotification(
      "Welcome to AEGIS",
      "Smart necklace monitoring active. All systems operational.",
      "success"
    );
  }
}, 2000);
