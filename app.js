// PulseFit AI Application Logic and State Management

// Core Application State
const state = {
  activeView: 'landing', // Active screen: landing, dashboard, planner, nutrition, analytics, chat, pricing, profile
  appMode: false,        // If true, shows app layout (sidebar + dashboard/app views), else landing layout
  
  user: {
    name: 'Alex Rivera',
    goal: 'gain-muscle', // gain-muscle, lose-weight, stay-healthy
    level: 'intermediate', // beginner, intermediate, advanced
    equipment: 'gym',      // gym, home, none
    frequency: 4,          // days per week
    weight: 78,            // kg
    height: 180,           // cm
    targetWeight: 82,      // kg
    calorieGoal: 2800,
    waterGoal: 8,          // cups (250ml each)
    waterIntake: 3,        // cups today
    streak: 5,             // consecutive days
    joinedDate: 'May 2026',
    unlockedBadges: ['streak-5', 'hydration-basic'],
  },

  foodLog: {
    breakfast: [
      { name: 'Oatmeal with protein powder', calories: 450, carbs: 55, protein: 35, fat: 8 },
      { name: 'Banana', calories: 105, carbs: 27, protein: 1, fat: 0 }
    ],
    lunch: [
      { name: 'Grilled Chicken Breast with Brown Rice', calories: 650, carbs: 70, protein: 50, fat: 12 }
    ],
    dinner: [
      { name: 'Salmon Fillet with Sweet Potato', calories: 580, carbs: 45, protein: 42, fat: 18 }
    ],
    snacks: [
      { name: 'Mixed Nuts (handful)', calories: 170, carbs: 6, protein: 6, fat: 15 }
    ]
  },

  chatHistory: [
    { sender: 'ai', text: "Hey Alex! Coach Pulse here. I looked over your goals to **build muscle** and notice you have an upper-body workout scheduled for today. Ready to crush it? Let me know if you need to adjust anything or want a high-protein snack idea!" }
  ],

  workoutPlan: null, // Generated program object
  activeWorkoutDay: 0, // Day selection
  
  // Custom dummy data for exercise database
  exercisesDB: {
    'gain-muscle': {
      'gym': [
        { name: 'Barbell Bench Press', sets: 4, reps: '8-10', duration: 90, desc: 'Keep shoulder blades retracted. Lower barbell to mid-chest.' },
        { name: 'Incline Dumbbell Press', sets: 3, reps: '10-12', duration: 75, desc: 'Set bench to 30 degrees. Focus on upper chest contraction.' },
        { name: 'Cable Crossover', sets: 3, reps: '12-15', duration: 60, desc: 'Bring hands down and forward. Squeeze chest at the peak.' },
        { name: 'Overhead Press (OHP)', sets: 4, reps: '8-10', duration: 90, desc: 'Press bar straight up, clearing chin. Engage core.' },
        { name: 'Dumbbell Lateral Raise', sets: 4, reps: '15', duration: 60, desc: 'Raise weights sideways. Keep pinkies slightly higher.' }
      ],
      'home': [
        { name: 'Decline Push-Ups', sets: 4, reps: '15-20', duration: 60, desc: 'Place feet on elevated surface. Focus on lower chest.' },
        { name: 'Diamond Push-Ups', sets: 3, reps: '12-15', duration: 60, desc: 'Hands together under chest forming a diamond.' },
        { name: 'Pike Push-Ups', sets: 3, reps: '10-12', duration: 75, desc: 'Elevate hips to form an inverted V. Press head downward.' },
        { name: 'Doorway Row Pulls', sets: 4, reps: '15', duration: 60, desc: 'Use doorframe to lean back and pull yourself forward.' }
      ],
      'none': [
        { name: 'Standard Push-Ups', sets: 4, reps: '20', duration: 60, desc: 'Keep body straight from head to heels. Squeeze core.' },
        { name: 'Towel Row Simulation', sets: 4, reps: '15', duration: 60, desc: 'Stand on a towel, pull up with maximum resistance.' },
        { name: 'Tricep Dips on Chair', sets: 3, reps: '15', duration: 60, desc: 'Lower body close to chair. Extend arms fully.' }
      ]
    },
    'lose-weight': {
      'gym': [
        { name: 'Treadmill Incline Intervals', sets: 1, reps: '20 mins', duration: 1200, desc: 'Alternate 1 min sprint at 1% incline and 1 min walk at 6%.' },
        { name: 'Rowing Machine Sprint', sets: 4, reps: '500m', duration: 180, desc: 'Keep chest high. Drive back through heels.' },
        { name: 'Kettlebell Swings', sets: 4, reps: '20', duration: 60, desc: 'Hinge at hips. Powerfully snap hips forward.' }
      ],
      'home': [
        { name: 'Burpees', sets: 4, reps: '15', duration: 60, desc: 'Drop to push-up, jump up explosively, clap hands above head.' },
        { name: 'Mountain Climbers', sets: 4, reps: '45s', duration: 60, desc: 'Keep core tight, pull knees to chest rapidly.' },
        { name: 'Jump Squats', sets: 3, reps: '20', duration: 60, desc: 'Squat low, explode upwards. Land softly on balls of feet.' }
      ],
      'none': [
        { name: 'High Knees Run', sets: 4, reps: '1 min', duration: 60, desc: 'Bring knees to waist height as quickly as possible.' },
        { name: 'Jumping Jacks', sets: 4, reps: '50', duration: 60, desc: 'Clap hands overhead, spread feet wide simultaneously.' },
        { name: 'Shadow Boxing', sets: 3, reps: '3 mins', duration: 180, desc: 'Punch continuously in air, rotating core.' }
      ]
    },
    'stay-healthy': {
      'gym': [
        { name: 'Lat Pulldown', sets: 3, reps: '12', duration: 75, desc: 'Pull bar to collarbone. Squeeze shoulder blades.' },
        { name: 'Leg Press', sets: 3, reps: '12', duration: 90, desc: 'Press plate out, do not lock knees. Feet shoulder-width.' },
        { name: 'Stationary Cycling', sets: 1, reps: '25 mins', duration: 1500, desc: 'Keep speed above 80 RPM. Maintain moderate resistance.' }
      ],
      'home': [
        { name: 'Bodyweight Squats', sets: 4, reps: '15', duration: 60, desc: 'Sit back into heels. Lower hips below knees.' },
        { name: 'Plank Hold', sets: 3, reps: '60s', duration: 60, desc: 'Keep body straight. Engage core, glutes, and shoulders.' },
        { name: 'Glute Bridges', sets: 3, reps: '15', duration: 60, desc: 'Lie on back, press hips to ceiling, squeeze glutes.' }
      ],
      'none': [
        { name: 'Bird Dog', sets: 3, reps: '12 each side', duration: 60, desc: 'Extend opposite arm and leg. Hold balance 2 seconds.' },
        { name: 'Cobra Stretch Pulls', sets: 3, reps: '15', duration: 60, desc: 'Lift upper body off floor, engaging lower back muscles.' },
        { name: 'Wall Sits', sets: 3, reps: '45s', duration: 60, desc: 'Keep knees at 90-degrees. Press back flat against wall.' }
      ]
    }
  }
};

// SVG Icon Helper
const icons = {
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M12 5v14"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>'
};

// Document Load Init
document.addEventListener('DOMContentLoaded', () => {
  initRouting();
  setupFAQ();
  setupPricingSwitch();
  setupWaterTracker();
  setupBMICalculator();
  setupWorkoutGenerator();
  setupWorkoutPlayer();
  setupNutritionTracker();
  setupAnalytics();
  setupAICoach();
  setupBeforeAfterSlider();
  setupProfileSettings();
  setupContactForm();
  
  // Default: Generate initial workout program based on user defaults
  generateWorkoutProgram(state.user.goal, state.user.equipment, state.user.frequency);
  renderDashboard();
});

// ROUTING / VIEW NAVIGATION CONTROL
function initRouting() {
  const marketingNav = document.getElementById('marketing-nav');
  const appHeader = document.getElementById('app-header');
  const sidebar = document.getElementById('app-sidebar');
  const bottomNav = document.getElementById('mobile-bottom-nav');
  
  // Navigation trigger selectors
  const navTriggers = document.querySelectorAll('[data-target]');
  navTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const target = trigger.getAttribute('data-target');
      navigateTo(target);
    });
  });
  
  // Header Logo click triggers home or dashboard
  document.getElementById('header-logo').addEventListener('click', () => {
    if (state.appMode) {
      navigateTo('dashboard');
    } else {
      navigateTo('landing');
    }
  });

  // Action buttons
  document.getElementById('btn-get-started').addEventListener('click', () => {
    enterAppMode();
    navigateTo('dashboard');
  });

  document.getElementById('btn-login').addEventListener('click', () => {
    enterAppMode();
    navigateTo('dashboard');
  });
  
  document.getElementById('sidebar-logout').addEventListener('click', () => {
    exitAppMode();
    navigateTo('landing');
  });
}

function enterAppMode() {
  state.appMode = true;
  document.getElementById('marketing-nav').style.display = 'none';
  document.getElementById('header-actions-marketing').style.display = 'none';
  document.getElementById('header-actions-app').style.display = 'flex';
  document.getElementById('app-sidebar').style.display = 'flex';
  
  // Responsive Bottom Nav Display
  if (window.innerWidth <= 768) {
    document.getElementById('mobile-bottom-nav').style.display = 'flex';
  }
  
  document.querySelector('.main-content').style.marginLeft = window.innerWidth <= 768 ? '0' : '260px';
  document.querySelector('.app-header').classList.remove('app-header-marketing');
}

function exitAppMode() {
  state.appMode = false;
  document.getElementById('marketing-nav').style.display = 'flex';
  document.getElementById('header-actions-marketing').style.display = 'flex';
  document.getElementById('header-actions-app').style.display = 'none';
  document.getElementById('app-sidebar').style.display = 'none';
  document.getElementById('mobile-bottom-nav').style.display = 'none';
  document.querySelector('.main-content').style.marginLeft = '0';
  document.querySelector('.app-header').classList.add('app-header-marketing');
}

function navigateTo(viewId) {
  state.activeView = viewId;
  
  // Toggle Page Visibility
  const pages = document.querySelectorAll('.page-view');
  pages.forEach(page => {
    if (page.id === `${viewId}-view`) {
      page.classList.add('active');
    } else {
      page.classList.remove('active');
    }
  });
  
  // Highlight Active Item in Sidebar & Bottom Navigation
  const sidebarItems = document.querySelectorAll('.sidebar-item');
  sidebarItems.forEach(item => {
    if (item.getAttribute('data-target') === viewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
  mobileNavItems.forEach(item => {
    if (item.getAttribute('data-target') === viewId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  // Highlight landing header links
  const landingNavLinks = document.querySelectorAll('.nav-link');
  landingNavLinks.forEach(link => {
    if (link.getAttribute('data-target') === viewId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Render view-specific dynamically updated elements
  if (viewId === 'dashboard') {
    renderDashboard();
  } else if (viewId === 'nutrition') {
    updateNutritionProgress();
  } else if (viewId === 'analytics') {
    renderAnalyticsCharts();
  } else if (viewId === 'profile') {
    renderProfileView();
  }

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// LANDING PAGE FUNCTIONALITY
function setupFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(item => {
    item.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      
      // Close other FAQs
      faqItems.forEach(other => other.classList.remove('open'));
      
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });
}

function setupPricingSwitch() {
  const toggle = document.getElementById('pricing-billing-switch');
  const pricePro = document.getElementById('price-pro');
  const priceElite = document.getElementById('price-elite');
  
  toggle.addEventListener('change', () => {
    if (toggle.checked) {
      // Annual Prices (discounted)
      pricePro.innerHTML = '$9<span>/mo</span>';
      priceElite.innerHTML = '$19<span>/mo</span>';
    } else {
      // Monthly Prices
      pricePro.innerHTML = '$15<span>/mo</span>';
      priceElite.innerHTML = '$29<span>/mo</span>';
    }
  });
}

function setupContactForm() {
  const form = document.getElementById('landing-contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    const originalText = btn.innerHTML;
    
    btn.disabled = true;
    btn.innerHTML = 'Sending Message...';
    
    setTimeout(() => {
      btn.innerHTML = '✓ Message Sent!';
      btn.style.background = 'var(--grad-success)';
      form.reset();
      
      setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalText;
        btn.style.background = 'var(--grad-primary)';
      }, 3000);
    }, 1500);
  });
}

// DASHBOARD RENDER & MOCK REVIEWS
function renderDashboard() {
  // Setup user details
  document.getElementById('dash-streak-count').textContent = `${state.user.streak} Days`;
  document.getElementById('dash-water-intake').textContent = `${state.user.waterIntake}/${state.user.waterGoal} Cups`;
  
  // Total calories burned mock formula based on activity
  const activeCalories = 450 + (state.user.streak * 20);
  document.getElementById('dash-calories-burned').textContent = `${activeCalories} kcal`;
  
  // Setup Quick Water display
  updateWaterCupDisplay();
  
  // Render Weekly Active Minutes SVG graph
  renderWeeklyActivityChart();

  // Render active workout preview
  renderDashboardWorkoutPreview();
}

function renderWeeklyActivityChart() {
  const container = document.getElementById('dash-activity-chart');
  if (!container) return;
  
  // Week days activity data points (Minutes)
  const activityData = [45, 60, 30, 0, 75, 50, 40];
  const maxVal = 90;
  const padding = 40;
  const chartHeight = 220;
  const chartWidth = container.clientWidth || 550;
  
  const stepX = (chartWidth - padding * 2) / (activityData.length - 1);
  const scaleY = (chartHeight - padding * 2) / maxVal;
  
  // Coordinates computation
  const points = activityData.map((d, i) => ({
    x: padding + i * stepX,
    y: chartHeight - padding - d * scaleY
  }));
  
  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    // Smooth bezier curve calculations
    const cpX1 = points[i-1].x + stepX / 2;
    const cpY1 = points[i-1].y;
    const cpX2 = points[i].x - stepX / 2;
    const cpY2 = points[i].y;
    pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
  }
  
  // Filled area path
  const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight - padding} L ${points[0].x} ${chartHeight - padding} Z`;
  
  // Labels definition
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const labelsX = days.map((day, i) => `
    <text x="${padding + i * stepX}" y="${chartHeight - 15}" fill="var(--text-secondary)" font-size="11" text-anchor="middle" font-family="var(--font-sans)">${day}</text>
  `).join('');
  
  const labelsY = [0, 30, 60, 90].map(val => `
    <text x="${padding - 10}" y="${chartHeight - padding - val * scaleY + 4}" fill="var(--text-muted)" font-size="11" text-anchor="end" font-family="var(--font-sans)">${val}m</text>
    <line x1="${padding}" y1="${chartHeight - padding - val * scaleY}" x2="${chartWidth - padding}" y2="${chartHeight - padding - val * scaleY}" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
  `).join('');

  const circles = points.map((p, i) => `
    <circle class="chart-dot" cx="${p.x}" cy="${p.y}" r="4" fill="var(--color-primary)" stroke="white" stroke-width="1.5" />
    <circle cx="${p.x}" cy="${p.y}" r="12" fill="var(--color-primary)" opacity="0" style="cursor:pointer;" onclick="showChartTooltip(${activityData[i]}, ${p.x}, ${p.y})"/>
  `).join('');

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${chartWidth} ${chartHeight}">
      <defs>
        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--color-primary)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--color-primary)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${labelsY}
      ${labelsX}
      <path class="chart-line-bg" d="${areaD}" fill="url(#chartGrad)" />
      <path class="chart-line" d="${pathD}" fill="none" stroke="var(--color-primary)" stroke-width="3" stroke-linecap="round" />
      ${circles}
      <g id="chart-tooltip-group" style="display:none;">
        <rect id="chart-tooltip-bg" rx="4" fill="rgba(0,0,0,0.85)" stroke="var(--border-glass-active)" stroke-width="1" width="55" height="30"/>
        <text id="chart-tooltip-text" fill="white" font-size="11" font-weight="bold" text-anchor="middle" y="18"></text>
      </g>
    </svg>
  `;
}

window.showChartTooltip = function(val, x, y) {
  const tooltipGroup = document.getElementById('chart-tooltip-group');
  const tooltipBg = document.getElementById('chart-tooltip-bg');
  const tooltipText = document.getElementById('chart-tooltip-text');
  
  if (!tooltipGroup) return;
  
  tooltipText.textContent = `${val} min`;
  tooltipBg.setAttribute('x', x - 27.5);
  tooltipBg.setAttribute('y', y - 40);
  tooltipText.setAttribute('x', x);
  tooltipText.setAttribute('y', y - 22);
  
  tooltipGroup.style.display = 'block';
};

// WATER TRACKER MODULE
function setupWaterTracker() {
  const addBtn = document.getElementById('btn-add-water');
  const removeBtn = document.getElementById('btn-remove-water');
  
  addBtn.addEventListener('click', () => {
    if (state.user.waterIntake < 12) {
      state.user.waterIntake++;
      updateWaterTrackerVisuals();
      checkBadgeUnlock();
    }
  });

  removeBtn.addEventListener('click', () => {
    if (state.user.waterIntake > 0) {
      state.user.waterIntake--;
      updateWaterTrackerVisuals();
    }
  });
}

function updateWaterTrackerVisuals() {
  document.getElementById('dash-water-intake').textContent = `${state.user.waterIntake}/${state.user.waterGoal} Cups`;
  updateWaterCupDisplay();
  
  // Sync on profile page if open
  const profileWater = document.getElementById('profile-water-stat');
  if (profileWater) {
    profileWater.textContent = `${state.user.waterIntake * 250} ml`;
  }
}

function updateWaterCupDisplay() {
  const fill = document.getElementById('water-fill-level');
  const label = document.getElementById('water-intake-percentage');
  if (!fill) return;

  const percentage = Math.min((state.user.waterIntake / state.user.waterGoal) * 100, 100);
  fill.style.height = `${percentage}%`;
  label.textContent = `${Math.round(percentage)}% of Daily Goal`;
}

// BMI CALCULATOR MODULE
function setupBMICalculator() {
  const weightInput = document.getElementById('bmi-weight');
  const heightInput = document.getElementById('bmi-height');
  
  // Set defaults
  weightInput.value = state.user.weight;
  heightInput.value = state.user.height;

  const inputs = [weightInput, heightInput];
  inputs.forEach(input => {
    input.addEventListener('input', calculateBMI);
  });
  
  calculateBMI(); // Init calculation
}

function calculateBMI() {
  const weight = parseFloat(document.getElementById('bmi-weight').value);
  const height = parseFloat(document.getElementById('bmi-height').value) / 100; // cm to m
  const scoreDisplay = document.getElementById('bmi-score');
  const statusDisplay = document.getElementById('bmi-status');
  const indicator = document.getElementById('bmi-indicator-pt');

  if (isNaN(weight) || isNaN(height) || height === 0) return;

  const bmi = (weight / (height * height)).toFixed(1);
  scoreDisplay.textContent = bmi;

  let status = 'Normal';
  let color = 'var(--color-success)';
  let positionPct = 50; // default center

  if (bmi < 18.5) {
    status = 'Underweight';
    color = 'var(--color-secondary)';
    positionPct = Math.max(10, (bmi / 18.5) * 25);
  } else if (bmi >= 18.5 && bmi < 25) {
    status = 'Normal Weight';
    color = 'var(--color-success)';
    positionPct = 25 + ((bmi - 18.5) / 6.5) * 25;
  } else if (bmi >= 25 && bmi < 30) {
    status = 'Overweight';
    color = '#ff7e40';
    positionPct = 50 + ((bmi - 25) / 5) * 25;
  } else {
    status = 'Obese';
    color = 'var(--color-primary)';
    positionPct = Math.min(90, 75 + ((bmi - 30) / 10) * 25);
  }

  statusDisplay.textContent = status;
  statusDisplay.style.color = color;
  indicator.style.left = `${positionPct}%`;
}

// AI WORKOUT PLAN GENERATOR
function setupWorkoutGenerator() {
  const form = document.getElementById('workout-generator-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const goal = document.getElementById('planner-goal').value;
    const equipment = document.getElementById('planner-equipment').value;
    const days = parseInt(document.getElementById('planner-frequency').value);
    
    // Simulate AI loading animation
    const resultsPanel = document.getElementById('generator-results-section');
    resultsPanel.innerHTML = `
      <div class="empty-state">
        <svg class="animate-spin" style="animation: spin 1.5s linear infinite; width:48px; height:48px;" fill="none" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="var(--color-primary)" stroke-width="3" stroke-dasharray="30 20" stroke-linecap="round"></circle>
        </svg>
        <h3 style="margin-top:20px; font-family:var(--font-title);">Generating Personalized Workout Plan...</h3>
        <p style="color:var(--text-secondary); margin-top:8px;">AI Coach Pulse is structuring your exercises and reps...</p>
      </div>
    `;
    
    setTimeout(() => {
      // Complete generator
      generateWorkoutProgram(goal, equipment, days);
      // Update global user settings state
      state.user.goal = goal;
      state.user.equipment = equipment;
      state.user.frequency = days;
    }, 1800);
  });
}

function generateWorkoutProgram(goal, equipment, frequency) {
  // Build a modular week schedule
  const routinesList = state.exercisesDB[goal][equipment] || state.exercisesDB[goal]['none'];
  
  // Format days
  const daysList = [];
  const muscleGroups = ['Upper Body Focus', 'Lower Body Power', 'Core & Cardio Shred', 'Active Recovery & Core'];
  
  for (let i = 0; i < frequency; i++) {
    // Select exercises slice for variety
    const sliceStart = (i * 2) % routinesList.length;
    let dayExercises = routinesList.slice(sliceStart, sliceStart + 4);
    if (dayExercises.length < 3) {
      dayExercises = dayExercises.concat(routinesList.slice(0, 3 - dayExercises.length));
    }

    daysList.push({
      name: `Day ${i + 1}`,
      title: muscleGroups[i % muscleGroups.length],
      exercises: dayExercises
    });
  }

  state.workoutPlan = {
    goal: goal,
    equipment: equipment,
    days: daysList
  };

  renderWorkoutPlanView();
}

function renderWorkoutPlanView() {
  const container = document.getElementById('generator-results-section');
  if (!container || !state.workoutPlan) return;

  const plan = state.workoutPlan;
  
  // Day selection cards HTML
  const dayCardsHTML = plan.days.map((day, idx) => `
    <div class="glass-panel workout-day-card ${idx === state.activeWorkoutDay ? 'active' : ''}" onclick="selectWorkoutDay(${idx})">
      <h4>${day.name}</h4>
      <p>${day.title}</p>
      <span style="font-size:0.75rem; color:var(--text-secondary); display:block; margin-top:8px;">${day.exercises.length} Exercises</span>
    </div>
  `).join('');

  // Active Day Exercises HTML
  const activeDay = plan.days[state.activeWorkoutDay];
  const exercisesHTML = activeDay.exercises.map((ex, idx) => `
    <div class="exercise-item">
      <div class="exercise-details">
        <h5>${idx + 1}. ${ex.name}</h5>
        <p>${ex.desc}</p>
      </div>
      <div style="display:flex; align-items:center; gap:16px;">
        <span class="exercise-stats-badge">${ex.sets} Sets x ${ex.reps}</span>
      </div>
    </div>
  `).join('');

  container.innerHTML = `
    <div class="workout-routine-header">
      <div>
        <h3 style="font-size:1.6rem; font-family:var(--font-title);"><span class="gradient-text">Custom Weekly Schedule</span></h3>
        <p style="color:var(--text-secondary); margin-top:4px;">Tailored to your goal with ${plan.equipment} equipment</p>
      </div>
      <button class="btn btn-primary" onclick="startWorkoutPlayer()">Start Session</button>
    </div>
    
    <div class="workout-routine-days">
      ${dayCardsHTML}
    </div>
    
    <div class="exercises-list">
      <h4 style="font-family:var(--font-title); font-size:1.2rem; border-bottom:1px solid var(--border-glass); padding-bottom:8px;">${activeDay.title} Details</h4>
      ${exercisesHTML}
    </div>
  `;
}

window.selectWorkoutDay = function(dayIdx) {
  state.activeWorkoutDay = dayIdx;
  renderWorkoutPlanView();
};

function renderDashboardWorkoutPreview() {
  const container = document.getElementById('dash-workout-preview');
  if (!container || !state.workoutPlan) return;

  const currentDay = state.workoutPlan.days[0];
  container.innerHTML = `
    <div class="workout-quick-info">
      <h3>${currentDay.title}</h3>
      <div class="workout-quick-meta">
        <span>🏋️ ${currentDay.exercises.length} Exercises</span>
        <span>⏱ 45 Mins Est.</span>
        <span>🔥 High Intensity</span>
      </div>
    </div>
    <button class="btn btn-primary btn-sm" onclick="navigateTo('planner')">Start Now</button>
  `;
}

// INTERACTIVE WORKOUT PLAYER SYSTEM
let playerTimer = null;
let playerDuration = 45; // default seconds per set
let playerTimeLeft = 45;
let playerIsRunning = false;
let currentExerciseIndex = 0;

function setupWorkoutPlayer() {
  const closeBtn = document.getElementById('btn-close-player');
  const toggleBtn = document.getElementById('btn-player-toggle');
  const skipBtn = document.getElementById('btn-player-skip');
  
  closeBtn.addEventListener('click', closeWorkoutPlayer);
  
  toggleBtn.addEventListener('click', () => {
    if (playerIsRunning) {
      pauseWorkoutTimer();
    } else {
      startWorkoutTimer();
    }
  });

  skipBtn.addEventListener('click', advanceWorkoutExercise);
}

window.startWorkoutPlayer = function() {
  if (!state.workoutPlan) return;
  
  const modal = document.getElementById('workout-player-modal');
  modal.classList.add('active');
  
  currentExerciseIndex = 0;
  loadPlayerExercise();
};

function loadPlayerExercise() {
  const activeDay = state.workoutPlan.days[state.activeWorkoutDay];
  const exercise = activeDay.exercises[currentExerciseIndex];
  
  document.getElementById('player-exercise-name').textContent = exercise.name;
  document.getElementById('player-exercise-desc').textContent = exercise.desc;
  document.getElementById('player-exercise-sets').textContent = `Set ${currentExerciseIndex + 1} of ${activeDay.exercises.length} • Target: ${exercise.sets}x${exercise.reps}`;

  playerDuration = exercise.duration || 60;
  playerTimeLeft = playerDuration;
  playerIsRunning = false;
  
  updatePlayerTimerUI();
  
  const playBtn = document.getElementById('btn-player-toggle');
  playBtn.innerHTML = '▶ Play';
  playBtn.style.background = 'var(--grad-primary)';
}

function startWorkoutTimer() {
  const playBtn = document.getElementById('btn-player-toggle');
  playBtn.innerHTML = '⏸ Pause';
  playBtn.style.background = 'rgba(255,255,255,0.08)';
  playerIsRunning = true;

  playerTimer = setInterval(() => {
    if (playerTimeLeft > 0) {
      playerTimeLeft--;
      updatePlayerTimerUI();
    } else {
      clearInterval(playerTimer);
      advanceWorkoutExercise();
    }
  }, 1000);
}

function pauseWorkoutTimer() {
  clearInterval(playerTimer);
  const playBtn = document.getElementById('btn-player-toggle');
  playBtn.innerHTML = '▶ Resume';
  playBtn.style.background = 'var(--grad-primary)';
  playerIsRunning = false;
}

function updatePlayerTimerUI() {
  const timeStr = formatTime(playerTimeLeft);
  document.getElementById('player-time').textContent = timeStr;
  
  // Progress Ring offset
  const progressLine = document.getElementById('player-progress');
  const pct = (playerTimeLeft / playerDuration);
  // Transform stroke offset
  progressLine.style.transform = `rotate(-90deg) scale(${pct})`;
}

function advanceWorkoutExercise() {
  clearInterval(playerTimer);
  const activeDay = state.workoutPlan.days[state.activeWorkoutDay];
  
  if (currentExerciseIndex < activeDay.exercises.length - 1) {
    currentExerciseIndex++;
    loadPlayerExercise();
  } else {
    // Workout session complete!
    triggerWorkoutCompletion();
  }
}

function triggerWorkoutCompletion() {
  closeWorkoutPlayer();
  
  // Increase streak
  state.user.streak++;
  renderDashboard();
  
  // Display toast message
  const toast = document.createElement('div');
  toast.className = 'glass-panel';
  toast.style.position = 'fixed';
  toast.style.bottom = '24px';
  toast.style.right = '24px';
  toast.style.padding = '20px 24px';
  toast.style.zIndex = '300';
  toast.style.border = '2px solid var(--color-success)';
  toast.style.boxShadow = '0 0 20px rgba(0,245,160,0.3)';
  toast.innerHTML = `
    <h4 style="color:var(--color-success); font-family:var(--font-title); font-size:1.1rem; margin-bottom:4px;">💪 Routine Completed!</h4>
    <p style="font-size:0.85rem;">Streak extended to ${state.user.streak} days! Keep it up!</p>
  `;
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    toast.style.transition = 'all 0.5s ease';
    setTimeout(() => toast.remove(), 500);
  }, 4000);
  
  checkBadgeUnlock();
}

function closeWorkoutPlayer() {
  clearInterval(playerTimer);
  playerIsRunning = false;
  document.getElementById('workout-player-modal').classList.remove('active');
}

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

// NUTRITION AND CALORIE TRACKER
function setupNutritionTracker() {
  const addFoodBtn = document.getElementById('btn-add-food');
  addFoodBtn.addEventListener('click', showAddFoodModal);
  
  // Add item selector triggers
  const submitFoodBtn = document.getElementById('btn-submit-food');
  submitFoodBtn.addEventListener('click', () => {
    const meal = document.getElementById('food-meal-select').value;
    const name = document.getElementById('food-name-input').value;
    const cals = parseInt(document.getElementById('food-cal-input').value);
    const carbs = parseInt(document.getElementById('food-carbs-input').value);
    const protein = parseInt(document.getElementById('food-protein-input').value);
    const fats = parseInt(document.getElementById('food-fats-input').value);

    if (!name || isNaN(cals)) return;

    state.foodLog[meal].push({
      name: name,
      calories: cals,
      carbs: carbs || 0,
      protein: protein || 0,
      fat: fats || 0
    });

    closeFoodModal();
    updateNutritionProgress();
    
    // Add success sound mock/visual toast
    renderFoodLogList();
  });

  const closeFoodBtn = document.getElementById('btn-close-food-modal');
  closeFoodBtn.addEventListener('click', closeFoodModal);
}

function showAddFoodModal() {
  document.getElementById('food-modal').classList.add('active');
}

function closeFoodModal() {
  document.getElementById('food-modal').classList.remove('active');
  document.getElementById('food-name-input').value = '';
  document.getElementById('food-cal-input').value = '';
  document.getElementById('food-carbs-input').value = '';
  document.getElementById('food-protein-input').value = '';
  document.getElementById('food-fats-input').value = '';
}

function updateNutritionProgress() {
  // Sum up macros
  let totalCal = 0;
  let totalCarbs = 0;
  let totalProtein = 0;
  let totalFat = 0;

  Object.keys(state.foodLog).forEach(meal => {
    state.foodLog[meal].forEach(item => {
      totalCal += item.calories;
      totalCarbs += item.carbs;
      totalProtein += item.protein;
      totalFat += item.fat;
    });
  });

  // Calculate percentages
  const calPct = Math.min((totalCal / state.user.calorieGoal) * 100, 100);
  const remainingCals = Math.max(state.user.calorieGoal - totalCal, 0);

  // Update labels
  document.getElementById('nutri-cal-consumed').textContent = `${totalCal} kcal`;
  document.getElementById('nutri-cal-remaining').textContent = `${remainingCals} kcal`;
  document.getElementById('radial-val').textContent = totalCal;
  
  // Radial stroke updates
  const radialStroke = document.getElementById('radial-circle-fill');
  if (radialStroke) {
    const circumference = 440; // 2 * pi * 70 r
    const offset = circumference - (calPct / 100) * circumference;
    radialStroke.style.strokeDashoffset = offset;
  }

  // Update Macro percentage bars
  // Goals targets: Carbs 350g, Protein 180g, Fats 80g
  const carbGoal = 350;
  const proteinGoal = 180;
  const fatGoal = 80;

  updateMacroFill('carbs', totalCarbs, carbGoal);
  updateMacroFill('protein', totalProtein, proteinGoal);
  updateMacroFill('fats', totalFat, fatGoal);

  // Sync log listings
  renderFoodLogList();
}

function updateMacroFill(id, cur, goal) {
  const bar = document.getElementById(`macro-bar-${id}`);
  const val = document.getElementById(`macro-val-${id}`);
  if (!bar || !val) return;

  const pct = Math.min((cur / goal) * 100, 100);
  bar.style.width = `${pct}%`;
  val.textContent = `${cur}g / ${goal}g`;
}

function renderFoodLogList() {
  const sections = ['breakfast', 'lunch', 'dinner', 'snacks'];
  sections.forEach(meal => {
    const itemsContainer = document.getElementById(`food-log-items-${meal}`);
    if (!itemsContainer) return;

    if (state.foodLog[meal].length === 0) {
      itemsContainer.innerHTML = `<span style="color:var(--text-muted);">No entries yet</span>`;
      return;
    }

    itemsContainer.innerHTML = state.foodLog[meal].map((food, idx) => `
      <div style="display:flex; justify-content:space-between; align-items:center; font-size:0.9rem; padding:8px 0; border-bottom:1px solid rgba(255,255,255,0.02)">
        <div>
          <span style="font-weight:500;">${food.name}</span>
          <span style="display:block; font-size:0.75rem; color:var(--text-secondary);">C:${food.carbs}g • P:${food.protein}g • F:${food.fat}g</span>
        </div>
        <div style="display:flex; align-items:center; gap:12px;">
          <span style="font-weight:bold; color:var(--color-primary);">${food.calories} kcal</span>
          <button style="background:none; border:none; color:var(--text-muted); cursor:pointer;" onclick="deleteFoodEntry('${meal}', ${idx})">${icons.trash}</button>
        </div>
      </div>
    `).join('');
  });
}

window.deleteFoodEntry = function(meal, index) {
  state.foodLog[meal].splice(index, 1);
  updateNutritionProgress();
};

// PROGRESS ANALYTICS & SVG CHARTS
function setupAnalytics() {
  // Set default before/after slider location
  const slider = document.getElementById('comp-slider');
  const divider = document.getElementById('comp-handle');
  const afterImg = document.getElementById('comp-image-after');
  
  if (!slider) return;
  
  // Set static slider paths
  document.getElementById('comp-image-before').style.backgroundImage = `url("assets/progress_before.png")`;
  afterImg.style.backgroundImage = `url("assets/progress_after.png")`;
}

function renderAnalyticsCharts() {
  // Render Weight history SVG Line Chart
  renderWeightHistoryChart();
  
  // Render Calorie breakdown bar chart
  renderCalorieComparisonChart();
  
  // Update report summary numbers
  document.getElementById('report-avg-calories').textContent = '2,640 kcal';
  document.getElementById('report-workouts').textContent = `${state.user.streak + 2} sessions`;
  document.getElementById('report-water').textContent = `${state.user.waterIntake + 4} cups/day`;
}

function renderWeightHistoryChart() {
  const container = document.getElementById('analytics-weight-chart');
  if (!container) return;

  const weights = [79.2, 78.8, 78.5, 78.0, 78.2, 78.0];
  const labels = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Today'];
  const minW = 77.0;
  const maxW = 80.0;
  const padding = 40;
  const h = 240;
  const w = container.clientWidth || 550;

  const stepX = (w - padding * 2) / (weights.length - 1);
  const scaleY = (h - padding * 2) / (maxW - minW);

  const points = weights.map((wt, i) => ({
    x: padding + i * stepX,
    y: h - padding - (wt - minW) * scaleY
  }));

  let pathD = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const cpX1 = points[i-1].x + stepX / 2;
    const cpY1 = points[i-1].y;
    const cpX2 = points[i].x - stepX / 2;
    const cpY2 = points[i].y;
    pathD += ` C ${cpX1} ${cpY1}, ${cpX2} ${cpY2}, ${points[i].x} ${points[i].y}`;
  }

  const areaD = `${pathD} L ${points[points.length - 1].x} ${h - padding} L ${points[0].x} ${h - padding} Z`;

  const gridY = [77.0, 78.0, 79.0, 80.0].map(val => `
    <text x="${padding - 10}" y="${h - padding - (val - minW) * scaleY + 4}" fill="var(--text-muted)" font-size="11" text-anchor="end">${val}kg</text>
    <line x1="${padding}" y1="${h - padding - (val - minW) * scaleY}" x2="${w - padding}" y2="${h - padding - (val - minW) * scaleY}" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
  `).join('');

  const gridX = labels.map((lb, i) => `
    <text x="${padding + i * stepX}" y="${h - 15}" fill="var(--text-secondary)" font-size="11" text-anchor="middle">${lb}</text>
  `).join('');

  const circles = points.map((p, i) => `
    <circle class="chart-dot" cx="${p.x}" cy="${p.y}" r="4" fill="var(--color-secondary)" stroke="white" stroke-width="1.5" />
  `).join('');

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}">
      <defs>
        <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="var(--color-secondary)" stop-opacity="0.3"/>
          <stop offset="100%" stop-color="var(--color-secondary)" stop-opacity="0"/>
        </linearGradient>
      </defs>
      ${gridY}
      ${gridX}
      <path class="chart-line-bg" d="${areaD}" fill="url(#weightGrad)" />
      <path class="chart-line" d="${pathD}" fill="none" stroke="var(--color-secondary)" stroke-width="3" stroke-linecap="round" />
      ${circles}
    </svg>
  `;
}

function renderCalorieComparisonChart() {
  const container = document.getElementById('analytics-calorie-chart');
  if (!container) return;

  // Data: Targets vs Consumed (5 days)
  const data = [
    { target: 2800, actual: 2750 },
    { target: 2800, actual: 2900 },
    { target: 2800, actual: 2600 },
    { target: 2800, actual: 2850 },
    { target: 2800, actual: 2650 }
  ];

  const labels = ['Fri', 'Sat', 'Sun', 'Mon', 'Tue'];
  const maxVal = 3200;
  const padding = 45;
  const h = 240;
  const w = container.clientWidth || 550;

  const barCount = data.length;
  const groupWidth = (w - padding * 2) / barCount;
  const barWidth = 16;
  const scaleY = (h - padding * 2) / maxVal;

  const barsHTML = data.map((d, i) => {
    const xBase = padding + i * groupWidth + (groupWidth - barWidth * 2 - 6) / 2;
    const yTarget = h - padding - d.target * scaleY;
    const hTarget = d.target * scaleY;

    const yActual = h - padding - d.actual * scaleY;
    const hActual = d.actual * scaleY;

    return `
      <!-- Target Bar -->
      <rect class="chart-bar" x="${xBase}" y="${yTarget}" width="${barWidth}" height="${hTarget}" fill="rgba(255,255,255,0.08)" rx="4"/>
      <!-- Actual Bar -->
      <rect class="chart-bar" x="${xBase + barWidth + 6}" y="${yActual}" width="${barWidth}" height="${hActual}" fill="var(--color-primary)" rx="4"/>
    `;
  }).join('');

  const gridY = [0, 1000, 2000, 3000].map(val => `
    <text x="${padding - 10}" y="${h - padding - val * scaleY + 4}" fill="var(--text-muted)" font-size="10" text-anchor="end">${val} kcal</text>
    <line x1="${padding}" y1="${h - padding - val * scaleY}" x2="${w - padding}" y2="${h - padding - val * scaleY}" stroke="rgba(255,255,255,0.03)" stroke-width="1"/>
  `).join('');

  const gridX = labels.map((lb, i) => `
    <text x="${padding + i * groupWidth + groupWidth / 2}" y="${h - 15}" fill="var(--text-secondary)" font-size="11" text-anchor="middle">${lb}</text>
  `).join('');

  container.innerHTML = `
    <svg width="100%" height="100%" viewBox="0 0 ${w} ${h}">
      ${gridY}
      ${gridX}
      ${barsHTML}
    </svg>
  `;
}

// BEFORE/AFTER PHOTO COMPARE SLIDER
function setupBeforeAfterSlider() {
  const container = document.getElementById('comp-slider');
  const handle = document.getElementById('comp-handle');
  const afterImg = document.getElementById('comp-image-after');

  if (!container || !handle || !afterImg) return;

  let active = false;

  const slide = (x) => {
    let rect = container.getBoundingClientRect();
    let position = ((x - rect.left) / rect.width) * 100;
    
    // Boundary lock
    if (position < 0) position = 0;
    if (position > 100) position = 100;

    handle.style.left = `${position}%`;
    afterImg.style.clipPath = `polygon(0 0, ${position}% 0, ${position}% 100%, 0 100%)`;
  };

  // Event handlers
  handle.addEventListener('mousedown', () => active = true);
  window.addEventListener('mouseup', () => active = false);
  
  window.addEventListener('mousemove', (e) => {
    if (!active) return;
    slide(e.clientX);
  });

  // Touch triggers
  handle.addEventListener('touchstart', () => active = true);
  window.addEventListener('touchend', () => active = false);
  
  window.addEventListener('touchmove', (e) => {
    if (!active) return;
    slide(e.touches[0].clientX);
  });
}

// AI FITNESS COACH CHAT MODULE
function setupAICoach() {
  const chatInput = document.getElementById('chat-msg-input');
  const sendBtn = document.getElementById('btn-chat-send');
  
  sendBtn.addEventListener('click', sendUserChatMessage);
  chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      sendUserChatMessage();
    }
  });

  // Chat preset quick prompt buttons
  const prompts = document.querySelectorAll('.chat-suggestion-chip');
  prompts.forEach(chip => {
    chip.addEventListener('click', () => {
      const text = chip.textContent;
      addUserMessageToChat(text);
      triggerAICoachResponse(text);
    });
  });
  
  renderChatMessages();
}

function sendUserChatMessage() {
  const input = document.getElementById('chat-msg-input');
  const text = input.value.trim();
  if (!text) return;

  addUserMessageToChat(text);
  input.value = '';
  
  triggerAICoachResponse(text);
}

function addUserMessageToChat(text) {
  state.chatHistory.push({ sender: 'user', text: text });
  renderChatMessages();
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages-view');
  if (!container) return;

  container.innerHTML = state.chatHistory.map(msg => `
    <div class="chat-message ${msg.sender}">
      <img src="${msg.sender === 'ai' ? 'assets/coach_avatar.png' : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100'}" class="chat-msg-avatar" alt="Avatar"/>
      <div class="chat-msg-bubble">
        ${parseMarkdown(msg.text)}
      </div>
    </div>
  `).join('');

  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
}

function triggerAICoachResponse(prompt) {
  // Temporary AI typing bubble
  const container = document.getElementById('chat-messages-view');
  const typingBubble = document.createElement('div');
  typingBubble.className = 'chat-message ai';
  typingBubble.id = 'ai-typing-loader';
  typingBubble.innerHTML = `
    <img src="assets/coach_avatar.png" class="chat-msg-avatar" alt="Avatar"/>
    <div class="chat-msg-bubble" style="display:flex; align-items:center; gap:4px;">
      <span class="animate-bounce" style="width:6px; height:6px; background:white; border-radius:50%; display:inline-block; animation-delay: 0s;"></span>
      <span class="animate-bounce" style="width:6px; height:6px; background:white; border-radius:50%; display:inline-block; animation-delay: 0.2s;"></span>
      <span class="animate-bounce" style="width:6px; height:6px; background:white; border-radius:50%; display:inline-block; animation-delay: 0.4s;"></span>
    </div>
  `;
  container.appendChild(typingBubble);
  container.scrollTop = container.scrollHeight;

  // Formulate AI coach expert responses based on keywords
  setTimeout(() => {
    // Remove loader
    const loader = document.getElementById('ai-typing-loader');
    if (loader) loader.remove();

    let reply = "I'm on it! As your coach, my recommendation is to maintain your active training streak and ensure you stay within your custom calorie values. What specific details can I clarify?";
    const query = prompt.toLowerCase();

    if (query.includes('recipe') || query.includes('protein') || query.includes('eat')) {
      reply = "Here's a quick Coach-approved recipe: **Super-Protein Chicken Rice Bowl**.\n\nIngredients:\n- 200g chicken breast (grilled)\n- 1 cup cooked brown rice\n- 1/2 avocado (sliced)\n- 1 cup steamed broccoli\n- Low-sodium soy sauce and ginger glaze.\n\n*Nutrition Profile: 620 kcal • 48g Protein • 52g Carbs • 14g Fat.*";
    } else if (query.includes('squat') || query.includes('form') || query.includes('injury')) {
      reply = "To lock down squat form and protect your back:\n1. **Footwork**: Keep heels shoulder-width apart, toes pointing 15 degrees out.\n2. **Hip Hinge**: Sit *back* first, as if locating a low chair behind you. Don't drive knees forward first.\n3. **Depth**: Lower until hips clear the kneecaps (parallel to ground).\n4. **Chest Position**: Focus forward, chest up, keeping core brace locked throughout.";
    } else if (query.includes('hiit') || query.includes('workout') || query.includes('cardio')) {
      reply = "Try this quick **10-minute AI Coach HIIT routine** (no equipment):\n\n- **0-2 mins**: Jumping Jacks (warm-up)\n- **2-4 mins**: High Knees sprint (45s on / 15s rest)\n- **4-6 mins**: Bodyweight Squats (45s on / 15s rest)\n- **6-8 mins**: Push-ups (45s on / 15s rest)\n- **8-10 mins**: Plank hold with mountain climbers.\n\nLet's get this energy burning!";
    } else if (query.includes('streak') || query.includes('badge')) {
      reply = "You are currently on a **5-day workout streak**! You have also unlocked the **Hydration Champion** badge. Keep logging water and completing routines to unlock the *Iron Lifter* badge next!";
    }

    state.chatHistory.push({ sender: 'ai', text: reply });
    renderChatMessages();
    checkBadgeUnlock();
  }, 1200);
}

// Basic markdown parsing helper (bold/lists/links)
function parseMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br/>');
}

// USER PROFILE AND BADGES MODULE
function setupProfileSettings() {
  const form = document.getElementById('profile-settings-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('profile-name-input').value;
    const goal = document.getElementById('profile-goal-select').value;
    const weight = parseFloat(document.getElementById('profile-weight-input').value);
    const height = parseFloat(document.getElementById('profile-height-input').value);
    
    // Save to state
    state.user.name = name;
    state.user.goal = goal;
    state.user.weight = weight;
    state.user.height = height;

    // Update Calorie target dynamically based on goal
    if (goal === 'lose-weight') {
      state.user.calorieGoal = 2000;
    } else if (goal === 'gain-muscle') {
      state.user.calorieGoal = 2800;
    } else {
      state.user.calorieGoal = 2300;
    }

    // Sync views
    updateNutritionProgress();
    calculateBMI();
    renderProfileView();
    
    // Flash Save Indicator
    const btn = form.querySelector('button');
    const org = btn.innerHTML;
    btn.innerHTML = 'Saved ✓';
    btn.style.background = 'var(--grad-success)';
    
    setTimeout(() => {
      btn.innerHTML = org;
      btn.style.background = 'var(--grad-primary)';
    }, 2000);
  });
}

function renderProfileView() {
  document.getElementById('profile-display-name').textContent = state.user.name;
  document.getElementById('profile-display-joined').textContent = `Member since ${state.user.joinedDate}`;
  
  // Sync inputs
  document.getElementById('profile-name-input').value = state.user.name;
  document.getElementById('profile-goal-select').value = state.user.goal;
  document.getElementById('profile-weight-input').value = state.user.weight;
  document.getElementById('profile-height-input').value = state.user.height;

  // Badges lists rendering
  const badgesList = [
    { id: 'streak-5', title: '5-Day Streak', desc: 'Workout 5 days in a row', icon: 'assets/badge_streak.png' },
    { id: 'hydration-basic', title: 'Water Champion', desc: 'Hit daily water goals', icon: 'assets/badge_hydration.png' },
    { id: 'iron-lifter', title: 'Iron Lifter', desc: 'Complete 10 strength sessions', icon: 'assets/badge_lifter.png' }
  ];

  const badgesGrid = document.getElementById('profile-badges-grid');
  if (!badgesGrid) return;

  badgesGrid.innerHTML = badgesList.map(badge => {
    const isUnlocked = state.user.unlockedBadges.includes(badge.id);
    return `
      <div class="glass-panel badge-card ${isUnlocked ? '' : 'locked'}">
        <img class="badge-icon-img" src="${badge.icon}" alt="${badge.title}"/>
        <h5>${badge.title}</h5>
        <p>${badge.desc}</p>
        <span style="font-size:0.65rem; font-weight:bold; color:${isUnlocked ? 'var(--color-success)' : 'var(--text-muted)'}; margin-top:8px;">
          ${isUnlocked ? 'UNLOCKED' : 'LOCKED'}
        </span>
      </div>
    `;
  }).join('');
}

// BADGE ACHIEVEMENT CONTROLLER
function checkBadgeUnlock() {
  let newlyUnlocked = false;

  // Streak condition
  if (state.user.streak >= 6 && !state.user.unlockedBadges.includes('iron-lifter')) {
    state.user.unlockedBadges.push('iron-lifter');
    newlyUnlocked = true;
    showBadgeUnlockAlert('Iron Lifter', 'Completed advanced routines', 'assets/badge_lifter.png');
  }

  if (state.user.waterIntake >= 8 && !state.user.unlockedBadges.includes('hydration-basic')) {
    state.user.unlockedBadges.push('hydration-basic');
    newlyUnlocked = true;
    showBadgeUnlockAlert('Water Champion', 'Hit 8 cups daily goal', 'assets/badge_hydration.png');
  }

  if (newlyUnlocked) {
    renderProfileView();
  }
}

function showBadgeUnlockAlert(title, desc, iconPath) {
  const alertPanel = document.createElement('div');
  alertPanel.className = 'glass-panel';
  alertPanel.style.position = 'fixed';
  alertPanel.style.top = '100px';
  alertPanel.style.left = '50%';
  alertPanel.style.transform = 'translateX(-50%)';
  alertPanel.style.padding = '24px 40px';
  alertPanel.style.zIndex = '350';
  alertPanel.style.border = '2px solid var(--color-secondary)';
  alertPanel.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.4)';
  alertPanel.style.textAlign = 'center';
  alertPanel.style.animation = 'fadeIn 0.5s cubic-bezier(0.18, 0.89, 0.32, 1.28) forwards';
  
  alertPanel.innerHTML = `
    <img src="${iconPath}" style="width:64px; height:64px; margin-bottom:12px; filter: drop-shadow(0 0 10px rgba(0, 242, 254, 0.5));" alt="badge"/>
    <h3 style="font-family:var(--font-title); font-size:1.3rem; color:var(--color-secondary); margin-bottom:4px;">✨ Badge Unlocked!</h3>
    <h4 style="font-size:1.1rem; margin-bottom:4px;">${title}</h4>
    <p style="font-size:0.85rem; color:var(--text-secondary);">${desc}</p>
  `;

  document.body.appendChild(alertPanel);

  setTimeout(() => {
    alertPanel.style.opacity = '0';
    alertPanel.style.transform = 'translateX(-50%) translateY(-20px)';
    alertPanel.style.transition = 'all 0.5s ease';
    setTimeout(() => alertPanel.remove(), 500);
  }, 4000);
}
