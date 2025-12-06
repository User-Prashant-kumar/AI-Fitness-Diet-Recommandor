// Page Navigation
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        navigateToPage(pageId);
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(item => {
            item.classList.remove('active');
        });
        this.classList.add('active');
    });
});

// Auth Navigation
document.getElementById('login-btn').addEventListener('click', function() {
    navigateToPage('login');
});

document.getElementById('signup-btn').addEventListener('click', function() {
    navigateToPage('signup');
});

document.getElementById('go-to-signup').addEventListener('click', function(e) {
    e.preventDefault();
    navigateToPage('signup');
});

document.getElementById('go-to-login').addEventListener('click', function(e) {
    e.preventDefault();
    navigateToPage('login');
});

document.querySelector('.get-started-btn').addEventListener('click', function(e) {
    e.preventDefault();
    navigateToPage('fitness-report');
});

function navigateToPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    document.getElementById(pageId).classList.add('active');
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Fitness Form Submission
document.getElementById('fitness-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const age = document.getElementById('age').value;
    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;
    const gender = document.getElementById('gender').value;
    const goal = document.getElementById('goal').value;
    const activity = document.getElementById('activity').value;
    const food = document.getElementById('food').value;
    
    // Generate fitness report
    generateFitnessReport(age, weight, height, gender, goal, activity, food);
    
    // Scroll to report
    document.getElementById('report-results').scrollIntoView({ behavior: 'smooth' });
});

// Generate Fitness Report
function generateFitnessReport(age, weight, height, gender, goal, activity, food) {
    // Calculate metrics
    const bmi = (weight / ((height/100) * (height/100))).toFixed(1);
    let bmr;
    
    if (gender === 'male') {
        bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
        bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }
    
    // Calculate TDEE based on activity level
    let activityMultiplier;
    switch(activity) {
        case 'sedentary': activityMultiplier = 1.2; break;
        case 'light': activityMultiplier = 1.375; break;
        case 'moderate': activityMultiplier = 1.55; break;
        case 'active': activityMultiplier = 1.725; break;
        case 'very-active': activityMultiplier = 1.9; break;
        default: activityMultiplier = 1.2;
    }
    
    const tdee = Math.round(bmr * activityMultiplier);
    
    // Determine BMI category
    let bmiCategory;
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';
    
    // Calculate ideal calorie intake based on goal
    let idealCalories;
    switch(goal) {
        case 'weight-loss': idealCalories = tdee - 500; break;
        case 'muscle-gain': idealCalories = tdee + 300; break;
        case 'toning': idealCalories = tdee; break;
        default: idealCalories = tdee;
    }
    
    // Generate report HTML
    const reportHTML = `
        <h2>Your Personalized Fitness Report</h2>
        
        <div class="report-section visible">
            <h3>🔥 USER SUMMARY</h3>
            <div class="user-summary">
                <div class="summary-item">
                    <h4>Age</h4>
                    <p>${age} years</p>
                </div>
                <div class="summary-item">
                    <h4>Weight</h4>
                    <p>${weight} kg</p>
                </div>
                <div class="summary-item">
                    <h4>Height</h4>
                    <p>${height} cm</p>
                </div>
                <div class="summary-item">
                    <h4>Gender</h4>
                    <p>${gender.charAt(0).toUpperCase() + gender.slice(1)}</p>
                </div>
                <div class="summary-item">
                    <h4>Fitness Goal</h4>
                    <p>${goal.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}</p>
                </div>
                <div class="summary-item">
                    <h4>Activity Level</h4>
                    <p>${activity.charAt(0).toUpperCase() + activity.slice(1)}</p>
                </div>
                <div class="summary-item">
                    <h4>Food Preference</h4>
                    <p>${food.charAt(0).toUpperCase() + food.slice(1)}</p>
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>🔥 DAILY CALORIE REQUIREMENT</h3>
            <div class="user-summary">
                <div class="summary-item">
                    <h4>BMI</h4>
                    <p>${bmi}</p>
                </div>
                <div class="summary-item">
                    <h4>BMR</h4>
                    <p>${Math.round(bmr)} calories</p>
                </div>
                <div class="summary-item">
                    <h4>TDEE</h4>
                    <p>${tdee} calories</p>
                </div>
                <div class="summary-item">
                    <h4>BMI Category</h4>
                    <p>${bmiCategory}</p>
                </div>
                <div class="summary-item">
                    <h4>Ideal Calories</h4>
                    <p>${idealCalories} calories/day</p>
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>🔥 PERSONALIZED DIET PLAN (Full Day)</h3>
            <div class="diet-plan">
                <div class="plan-item">
                    <h4>Breakfast (7:00-8:00 AM)</h4>
                    <p>${generateMeal('breakfast', food, goal)}</p>
                </div>
                <div class="plan-item">
                    <h4>Mid-Morning Snack (10:30-11:00 AM)</h4>
                    <p>${generateMeal('snack', food, goal)}</p>
                </div>
                <div class="plan-item">
                    <h4>Lunch (12:30-1:30 PM)</h4>
                    <p>${generateMeal('lunch', food, goal)}</p>
                </div>
                <div class="plan-item">
                    <h4>Evening Snack (4:00-4:30 PM)</h4>
                    <p>${generateMeal('snack', food, goal)}</p>
                </div>
                <div class="plan-item">
                    <h4>Dinner (7:00-8:00 PM)</h4>
                    <p>${generateMeal('dinner', food, goal)}</p>
                </div>
                <div class="plan-item">
                    <h4>Water Intake</h4>
                    <p>3-4 liters throughout the day</p>
                </div>
            </div>
            <p><strong>Customization:</strong> ${getFoodCustomization(food)}</p>
            <p><strong>Sugar-Free Suggestions:</strong> Use natural sweeteners like stevia, avoid processed foods, choose whole fruits over juices.</p>
        </div>
        
        <div class="report-section">
            <h3>🔥 PERSONALIZED WORKOUT PLAN</h3>
            <div class="workout-plan">
                ${generateWorkoutPlan(goal, activity)}
            </div>
        </div>
        
        <div class="report-section">
            <h3>🔥 WEEKLY PROGRESS TRACKING</h3>
            <div class="progress-tracking">
                <div class="progress-item">
                    <h4>Week 1</h4>
                    <p>Weight: ${(goal === 'weight-loss' ? weight-0.5 : goal === 'muscle-gain' ? parseFloat(weight)+0.2 : weight).toFixed(1)} kg</p>
                    <p>Strength: Beginner level</p>
                    <p>Stamina: Low to Moderate</p>
                    <p>Diet Consistency: 70%</p>
                </div>
                <div class="progress-item">
                    <h4>Week 2</h4>
                    <p>Weight: ${(goal === 'weight-loss' ? weight-1.0 : goal === 'muscle-gain' ? parseFloat(weight)+0.4 : weight).toFixed(1)} kg</p>
                    <p>Strength: Improved form</p>
                    <p>Stamina: Moderate</p>
                    <p>Diet Consistency: 80%</p>
                </div>
                <div class="progress-item">
                    <h4>Week 3</h4>
                    <p>Weight: ${(goal === 'weight-loss' ? weight-1.8 : goal === 'muscle-gain' ? parseFloat(weight)+0.7 : weight).toFixed(1)} kg</p>
                    <p>Strength: Noticeable improvement</p>
                    <p>Stamina: Moderate to Good</p>
                    <p>Diet Consistency: 85%</p>
                </div>
                <div class="progress-item">
                    <h4>Week 4</h4>
                    <p>Weight: ${(goal === 'weight-loss' ? weight-2.5 : goal === 'muscle-gain' ? parseFloat(weight)+1.0 : weight).toFixed(1)} kg</p>
                    <p>Strength: Significant gains</p>
                    <p>Stamina: Good</p>
                    <p>Diet Consistency: 90%</p>
                </div>
            </div>
        </div>
        
        <div class="report-section">
            <h3>🔥 AI TIPS & SUGGESTIONS</h3>
            <ul class="tips-list">
                <li><strong>Lifestyle Changes:</strong> Prioritize 7-8 hours of quality sleep, manage stress through meditation, and stay consistent with your routine.</li>
                <li><strong>Diet Mistakes to Avoid:</strong> Don't skip meals, avoid excessive processed foods, and don't drastically cut calories.</li>
                <li><strong>Workout Mistakes to Avoid:</strong> Never skip warm-up, maintain proper form over heavy weights, and allow adequate recovery time.</li>
                <li><strong>Motivation Guidance:</strong> Track small wins, find a workout buddy, and focus on how exercise makes you feel, not just how you look.</li>
                <li><strong>Living Free:</strong> Fitness is a journey, not a destination. Embrace the process, listen to your body, and find joy in movement.</li>
            </ul>
        </div>
    `;
    
    document.getElementById('report-results').innerHTML = reportHTML;
    
    // Add animation to report sections
    const reportSections = document.querySelectorAll('.report-section');
    reportSections.forEach((section, index) => {
        setTimeout(() => {
            section.classList.add('visible');
        }, 300 * index);
    });
}

function generateMeal(mealType, foodPref, goal) {
    const vegOptions = {
        breakfast: ["Oats with fruits and nuts", "Vegetable poha with sprouts", "Multigrain toast with avocado", "Besan chilla with mint chutney"],
        lunch: ["Brown rice with dal and vegetables", "Quinoa salad with chickpeas", "Whole wheat roti with vegetable curry", "Lentil soup with whole grain bread"],
        dinner: ["Grilled tofu with steamed vegetables", "Vegetable stir-fry with quinoa", "Moong dal khichdi with salad", "Stuffed bell peppers with brown rice"],
        snack: ["Fruit bowl", "Handful of nuts", "Greek yogurt with berries", "Roasted chickpeas"]
    };
    
    const nonVegOptions = {
        breakfast: ["Scrambled eggs with whole wheat toast", "Chicken sausage with vegetables", "Protein smoothie with banana", "Egg bhurji with multigrain roti"],
        lunch: ["Grilled chicken with quinoa and vegetables", "Fish curry with brown rice", "Turkey sandwich on whole grain bread", "Chicken salad with olive oil dressing"],
        dinner: ["Baked salmon with roasted vegetables", "Lean steak with sweet potato", "Chicken stir-fry with broccoli", "Tuna salad with whole grain crackers"],
        snack: ["Hard-boiled eggs", "Turkey slices", "Protein shake", "Greek yogurt with nuts"]
    };
    
    const veganOptions = {
        breakfast: ["Smoothie bowl with plant-based protein", "Chia seed pudding with fruits", "Avocado toast on whole grain bread", "Oatmeal with almond milk and nuts"],
        lunch: ["Lentil curry with brown rice", "Chickpea salad wrap", "Vegetable and tofu stir-fry", "Black bean burger with sweet potato fries"],
        dinner: ["Lentil soup with whole grain bread", "Vegetable curry with quinoa", "Stuffed mushrooms with wild rice", "Vegan chili with cornbread"],
        snack: ["Apple with almond butter", "Mixed nuts and seeds", "Veggie sticks with hummus", "Roasted edamame"]
    };
    
    let options;
    switch(foodPref) {
        case 'veg': options = vegOptions; break;
        case 'non-veg': options = nonVegOptions; break;
        case 'vegan': options = veganOptions; break;
        case 'pescatarian': options = {...nonVegOptions, breakfast: [...vegOptions.breakfast, "Smoked salmon on toast"], dinner: [...nonVegOptions.dinner.filter(item => !item.includes('chicken') && !item.includes('steak') && !item.includes('turkey')), "Grilled fish with vegetables"]}; break;
        default: options = vegOptions;
    }
    
    const mealOptions = options[mealType];
    return mealOptions[Math.floor(Math.random() * mealOptions.length)];
}

function getFoodCustomization(foodPref) {
    switch(foodPref) {
        case 'veg': return "Vegetarian plan focusing on plant-based proteins like lentils, beans, and dairy.";
        case 'non-veg': return "Includes lean meats, fish, and eggs for high-quality protein sources.";
        case 'vegan': return "100% plant-based, focusing on legumes, nuts, seeds, and whole grains.";
        case 'pescatarian': return "Includes fish and seafood along with plant-based foods, excluding other meats.";
        default: return "Balanced diet with variety of food groups.";
    }
}

function generateWorkoutPlan(goal, activity) {
    const workoutDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    let workoutHTML = '';
    
    workoutDays.forEach(day => {
        let workout;
        
        if (day === 'Sunday') {
            workout = "Rest day or active recovery (light walking, stretching)";
        } else if (day === 'Wednesday' && activity !== 'sedentary') {
            workout = "Cardio focus: 30 mins running/biking + 20 mins HIIT + 10 mins cool down";
        } else {
            switch(goal) {
                case 'weight-loss':
                    workout = "Full body circuit: Squats (3x15), Push-ups (3x12), Lunges (3x12 each leg), Plank (3x30 sec), Jumping jacks (3x1 min)";
                    break;
                case 'muscle-gain':
                    if (day === 'Monday' || day === 'Thursday') {
                        workout = "Upper body: Bench press (4x8), Rows (4x8), Shoulder press (3x10), Bicep curls (3x12), Tricep extensions (3x12)";
                    } else {
                        workout = "Lower body: Squats (4x8), Deadlifts (4x6), Leg press (3x10), Calf raises (3x15), Leg curls (3x12)";
                    }
                    break;
                case 'toning':
                    workout = "Full body toning: Dumbbell squats (3x15), Dumbbell rows (3x12), Glute bridges (3x15), Shoulder press (3x12), Russian twists (3x20)";
                    break;
                default:
                    workout = "General fitness: Warm-up (10 mins), Cardio (20 mins), Strength training (20 mins), Cool down (10 mins)";
            }
        }
        
        workoutHTML += `
            <div class="plan-item">
                <h4>${day}</h4>
                <p>${workout}</p>
                <p><strong>Intensity:</strong> ${getIntensity(day, goal, activity)}</p>
            </div>
        `;
    });
    
    return workoutHTML;
}

function getIntensity(day, goal, activity) {
    if (day === 'Sunday') return 'Low';
    if (activity === 'sedentary' || activity === 'light') return 'Moderate';
    if (goal === 'weight-loss') return 'High';
    if (goal === 'muscle-gain' && (day === 'Monday' || day === 'Thursday')) return 'High';
    return 'Moderate to High';
}

// Initialize Charts
document.addEventListener('DOMContentLoaded', function() {
    // Progress Chart
    const progressCtx = document.getElementById('progressChart').getContext('2d');
    const progressChart = new Chart(progressCtx, {
        type: 'line',
        data: {
            labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5', 'Week 6'],
            datasets: [{
                label: 'Weight (kg)',
                data: [72.5, 71.8, 70.9, 70.2, 69.5, 68.7],
                borderColor: '#ff6b35',
                backgroundColor: 'rgba(255, 107, 53, 0.1)',
                tension: 0.3,
                fill: true
            }, {
                label: 'Body Fat %',
                data: [22, 21.2, 20.5, 19.8, 19.2, 18.5],
                borderColor: '#004e89',
                backgroundColor: 'rgba(0, 78, 137, 0.1)',
                tension: 0.3,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Weight & Body Fat Progress'
                }
            }
        }
    });

    // Nutrition Chart
    const nutritionCtx = document.getElementById('nutritionChart').getContext('2d');
    const nutritionChart = new Chart(nutritionCtx, {
        type: 'doughnut',
        data: {
            labels: ['Protein', 'Carbs', 'Fats'],
            datasets: [{
                data: [30, 40, 30],
                backgroundColor: [
                    '#ff6b35',
                    '#004e89',
                    '#00a896'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Macronutrient Distribution'
                }
            }
        }
    });

    // Macro Chart
    const macroCtx = document.getElementById('macroChart').getContext('2d');
    const macroChart = new Chart(macroCtx, {
        type: 'bar',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [{
                label: 'Protein (g)',
                data: [120, 110, 130, 125, 115, 105, 120],
                backgroundColor: '#ff6b35'
            }, {
                label: 'Carbs (g)',
                data: [200, 180, 220, 210, 190, 170, 200],
                backgroundColor: '#004e89'
            }, {
                label: 'Fats (g)',
                data: [60, 55, 65, 62, 58, 52, 60],
                backgroundColor: '#00a896'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                title: {
                    display: true,
                    text: 'Weekly Macronutrient Intake'
                }
            }
        }
    });
});

// Auth Forms
document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Login functionality would be implemented in a real application');
    navigateToPage('dashboard');
});

document.getElementById('signup-form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Account creation would be implemented in a real application');
    navigateToPage('dashboard');
});