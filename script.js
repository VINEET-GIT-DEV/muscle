import { muscles, exercises } from './data.js';

const app = {
  state: {
    view: 'exercises',
    selectedMuscle: null,
    searchQuery: '',
    difficulty: 'All',
    equipment: 'All',
    workouts: JSON.parse(localStorage.getItem('workouts') || '[]'),
    isMobileMenuOpen: false,
    exerciseToAdd: null
  },

  init() {
    this.renderMuscleButtons();
    this.setupBodyMap();
    this.calculate();
    this.updateView();
    if (window.lucide) window.lucide.createIcons();
  },

  navigate(view) {
    this.state.view = view;
    if (view === 'exercises') {
      this.state.selectedMuscle = null;
      this.state.searchQuery = '';
      document.getElementById('search-input').value = '';
      document.getElementById('mobile-search-input').value = '';
    }
    this.state.isMobileMenuOpen = false;
    document.getElementById('mobile-menu').classList.add('hidden');
    this.updateView();
  },

  toggleMobileMenu() {
    this.state.isMobileMenuOpen = !this.state.isMobileMenuOpen;
    const menu = document.getElementById('mobile-menu');
    if (this.state.isMobileMenuOpen) {
      menu.classList.remove('hidden');
    } else {
      menu.classList.add('hidden');
    }
  },

  updateView() {
    // Update Nav
    ['exercises', 'workouts', 'calculators'].forEach(v => {
      document.getElementById('nav-' + v).classList.toggle('text-red-500', this.state.view === v);
      document.getElementById('mob-nav-' + v).classList.toggle('text-red-500', this.state.view === v);
      document.getElementById('mob-nav-' + v).classList.toggle('text-gray-300', this.state.view !== v);
    });

    // Toggle Views
    document.getElementById('view-exercises').classList.toggle('hidden', this.state.view !== 'exercises');
    document.getElementById('view-workouts').classList.toggle('hidden', this.state.view !== 'workouts');
    document.getElementById('view-calculators').classList.toggle('hidden', this.state.view !== 'calculators');

    if (this.state.view === 'exercises') {
      this.renderExercisesView();
    } else if (this.state.view === 'workouts') {
      this.renderWorkouts();
    }
    if (window.lucide) window.lucide.createIcons();
  },

  setupBodyMap() {
    const els = document.querySelectorAll('#body-map-container svg .muscle-path');
    els.forEach(el => {
      el.addEventListener('click', (e) => {
         const muscleId = el.getAttribute('data-muscle');
         if (muscleId) {
           this.selectMuscle(muscleId);
         }
      });
    });
  },

  renderMuscleButtons() {
    const container = document.getElementById('muscle-list-buttons');
    container.innerHTML = muscles.map(m => `
      <button onclick="app.selectMuscle('${m.id}')" class="px-4 py-3 bg-gray-800/50 hover:bg-gray-700 border border-gray-700 hover:border-red-500/50 rounded-xl text-sm font-medium text-gray-300 hover:text-white transition-all text-center">
        ${m.name}
      </button>
    `).join('');
  },

  selectMuscle(id) {
    this.state.selectedMuscle = id;
    this.state.searchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('mobile-search-input').value = '';
    
    // Highlight SVG
    document.querySelectorAll('#body-map-container svg .muscle-path').forEach(p => {
      p.classList.remove('selected-muscle');
      if (p.getAttribute('data-muscle') === id) {
        p.classList.add('selected-muscle');
      }
    });

    this.renderExercisesView();
  },

  clearSelection() {
    this.state.selectedMuscle = null;
    this.state.searchQuery = '';
    document.getElementById('search-input').value = '';
    document.getElementById('mobile-search-input').value = '';
    document.querySelectorAll('#body-map-container svg .muscle-path').forEach(p => p.classList.remove('selected-muscle'));
    this.renderExercisesView();
  },

  handleSearch(e) {
    this.state.searchQuery = e.target.value;
    if (this.state.searchQuery) {
      this.state.view = 'exercises';
      this.state.selectedMuscle = null;
    }
    this.updateView();
  },

  handleFilter() {
    this.state.difficulty = document.getElementById('difficulty-filter').value;
    this.state.equipment = document.getElementById('equipment-filter').value;
    this.renderExercisesView();
  },

  renderExercisesView() {
    const isSearching = this.state.searchQuery.trim().length > 0;
    
    document.getElementById('body-map-container').classList.toggle('hidden', this.state.selectedMuscle || isSearching);
    document.getElementById('exercise-list-container').classList.toggle('hidden', !this.state.selectedMuscle && !isSearching);

    if (!this.state.selectedMuscle && !isSearching) return;

    let displayed = isSearching ? exercises : exercises.filter(e => e.muscleId === this.state.selectedMuscle);

    if (isSearching) {
      const q = this.state.searchQuery.toLowerCase();
      displayed = displayed.filter(e => 
        e.name.toLowerCase().includes(q) || 
        e.muscleId.toLowerCase().includes(q) ||
        e.equipment.toLowerCase().includes(q)
      );
    }

    if (this.state.difficulty !== 'All') {
      displayed = displayed.filter(e => e.difficulty === this.state.difficulty);
    }

    if (this.state.equipment !== 'All') {
      displayed = displayed.filter(e => {
        const eq = e.equipment.toLowerCase();
        if (this.state.equipment === 'Bodyweight') return eq.includes('bodyweight') || eq.includes('pull-up') || eq.includes('dip');
        if (this.state.equipment === 'Dumbbells') return eq.includes('dumbbell');
        if (this.state.equipment === 'Barbell') return eq.includes('barbell') || eq.includes('ez bar');
        if (this.state.equipment === 'Cables & Machines') return eq.includes('cable') || eq.includes('machine') || eq.includes('pec deck');
        return true;
      });
    }

    let title = 'Exercises';
    if (isSearching) title = `Search Results for "${this.state.searchQuery}"`;
    else if (this.state.selectedMuscle) {
      const m = muscles.find(m => m.id === this.state.selectedMuscle);
      if (m) title = `Exercises for ${m.name}`;
    }
    document.getElementById('exercise-list-title').innerHTML = `<span class="bg-red-500 w-2 h-8 rounded-full"></span> ${title}`;

    const grid = document.getElementById('exercise-grid');
    if (displayed.length === 0) {
      grid.innerHTML = `<div class="col-span-full text-gray-400 text-center py-12 bg-gray-800/50 rounded-2xl border border-gray-700">No exercises found matching your criteria.</div>`;
    } else {
      grid.innerHTML = displayed.map(ex => `
        <div class="bg-gray-800/80 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-red-500/50 transition-all group flex flex-col shadow-lg hover:shadow-red-500/10">
          <a href="https://www.youtube.com/watch?v=${ex.videoId}" target="_blank" rel="noopener noreferrer" class="relative block aspect-video overflow-hidden bg-gray-900">
            <img src="https://img.youtube.com/vi/${ex.videoId}/hqdefault.jpg" alt="${ex.name}" class="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" referrerpolicy="no-referrer" />
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="bg-red-500/90 text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 shadow-xl">
                <i data-lucide="play" class="w-6 h-6 fill-current"></i>
              </div>
            </div>
            <div class="absolute bottom-2 right-2 bg-black/80 text-white text-xs font-bold px-2 py-1 rounded">TUTORIAL</div>
          </a>
          <div class="p-6 flex flex-col flex-grow">
            <div class="flex justify-between items-start mb-3 gap-2">
              <h3 class="text-xl font-bold text-white group-hover:text-red-400 transition-colors">${ex.name}</h3>
              <button onclick="app.openModal('${ex.id}')" class="p-2 bg-gray-700 hover:bg-red-500 text-white rounded-xl transition-colors flex-shrink-0 shadow-md" title="Add to Workout">
                <i data-lucide="plus" class="w-4 h-4"></i>
              </button>
            </div>
            <p class="text-gray-400 mb-6 leading-relaxed text-sm flex-grow">${ex.description}</p>
            <div class="flex flex-wrap gap-3 text-xs font-medium mt-auto">
              <div class="flex items-center gap-1.5 text-gray-300 bg-gray-700/50 px-2.5 py-1.5 rounded-lg">
                <i data-lucide="activity" class="w-3.5 h-3.5 text-red-400"></i> ${ex.difficulty}
              </div>
              <div class="flex items-center gap-1.5 text-gray-300 bg-gray-700/50 px-2.5 py-1.5 rounded-lg">
                <i data-lucide="dumbbell" class="w-3.5 h-3.5 text-red-400"></i> ${ex.equipment}
              </div>
            </div>
          </div>
        </div>
      `).join('');
    }
    if (window.lucide) window.lucide.createIcons();
  },

  // Workout Builder
  openModal(exerciseId) {
    this.state.exerciseToAdd = exercises.find(e => e.id === exerciseId);
    document.getElementById('modal-exercise-name').innerText = this.state.exerciseToAdd.name;
    document.getElementById('new-workout-name').value = '';
    
    const list = document.getElementById('modal-workouts-list');
    list.innerHTML = this.state.workouts.map(w => `
      <button onclick="app.addToWorkout('${w.id}')" class="w-full text-left px-4 py-3 bg-gray-800 hover:bg-gray-700 border border-transparent hover:border-gray-600 rounded-xl text-white transition-all flex justify-between items-center group">
        <span class="font-medium">${w.name}</span>
        <span class="text-xs text-gray-500 group-hover:text-gray-300 transition-colors">${w.exercises.length} exercises</span>
      </button>
    `).join('');

    document.getElementById('modal-add-workout').classList.remove('hidden');
  },

  closeModal() {
    this.state.exerciseToAdd = null;
    document.getElementById('modal-add-workout').classList.add('hidden');
  },

  addToWorkout(workoutId) {
    const workout = this.state.workouts.find(w => w.id === workoutId);
    if (workout && this.state.exerciseToAdd) {
      workout.exercises.push(this.state.exerciseToAdd);
      this.saveWorkouts();
      this.closeModal();
      if (this.state.view === 'workouts') this.renderWorkouts();
    }
  },

  createNewWorkout() {
    const name = document.getElementById('new-workout-name').value.trim();
    if (name && this.state.exerciseToAdd) {
      this.state.workouts.push({
        id: Date.now().toString(),
        name: name,
        exercises: [this.state.exerciseToAdd]
      });
      this.saveWorkouts();
      this.closeModal();
      if (this.state.view === 'workouts') this.renderWorkouts();
    }
  },

  removeWorkout(id) {
    this.state.workouts = this.state.workouts.filter(w => w.id !== id);
    this.saveWorkouts();
    this.renderWorkouts();
  },

  removeExercise(workoutId, index) {
    const workout = this.state.workouts.find(w => w.id === workoutId);
    if (workout) {
      workout.exercises.splice(index, 1);
      this.saveWorkouts();
      this.renderWorkouts();
    }
  },

  saveWorkouts() {
    localStorage.setItem('workouts', JSON.stringify(this.state.workouts));
  },

  renderWorkouts() {
    const container = document.getElementById('workouts-container');
    if (this.state.workouts.length === 0) {
      container.innerHTML = `
        <div class="text-center py-20">
          <div class="bg-gray-800/50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
            <i data-lucide="dumbbell" class="w-10 h-10 text-gray-500"></i>
          </div>
          <h2 class="text-2xl font-bold text-white mb-4">No Workouts Yet</h2>
          <p class="text-gray-400 max-w-md mx-auto">Go to the Exercises tab and click the "+" button on any exercise to start building your custom routines.</p>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    container.innerHTML = this.state.workouts.map(w => `
      <div class="bg-gray-900/50 border border-gray-800 rounded-[2rem] p-6 md:p-8 shadow-xl">
        <div class="flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
          <h3 class="text-2xl font-bold text-white">${w.name}</h3>
          <button onclick="app.removeWorkout('${w.id}')" class="text-gray-500 hover:text-red-500 transition-colors p-2 bg-gray-800 hover:bg-gray-700 rounded-xl" title="Delete Routine">
            <i data-lucide="trash-2" class="w-5 h-5"></i>
          </button>
        </div>
        ${w.exercises.length === 0 ? '<p class="text-gray-500 italic">No exercises added yet.</p>' : `
          <div class="space-y-3">
            ${w.exercises.map((ex, i) => `
              <div class="flex items-center gap-4 bg-gray-800/50 p-3 sm:p-4 rounded-2xl border border-gray-700/50 hover:border-gray-600 transition-colors group">
                <img src="https://img.youtube.com/vi/${ex.videoId}/mqdefault.jpg" alt="${ex.name}" class="hidden sm:block w-24 h-16 object-cover rounded-lg" referrerpolicy="no-referrer" />
                <div class="flex-1 min-w-0">
                  <h4 class="text-white font-semibold truncate">${ex.name}</h4>
                  <div class="flex flex-wrap gap-2 sm:gap-3 text-xs text-gray-400 mt-1">
                    <span class="flex items-center gap-1"><i data-lucide="activity" class="w-3 h-3"></i> ${ex.difficulty}</span>
                    <span class="flex items-center gap-1 truncate"><i data-lucide="dumbbell" class="w-3 h-3"></i> ${ex.equipment}</span>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <a href="https://www.youtube.com/watch?v=${ex.videoId}" target="_blank" rel="noopener noreferrer" class="p-2 sm:p-3 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-colors" title="Watch Tutorial">
                    <i data-lucide="play" class="w-4 h-4 fill-current"></i>
                  </a>
                  <button onclick="app.removeExercise('${w.id}', ${i})" class="p-2 sm:p-3 text-gray-500 hover:text-red-500 hover:bg-gray-800 rounded-xl transition-colors" title="Remove from Routine">
                    <i data-lucide="x" class="w-4 h-4"></i>
                  </button>
                </div>
              </div>
            `).join('')}
          </div>
        `}
      </div>
    `).join('');
    if (window.lucide) window.lucide.createIcons();
  },

  // Calculators
  calculate() {
    const age = parseInt(document.getElementById('calc-age').value) || 0;
    const gender = document.getElementById('calc-gender').value;
    const weight = parseFloat(document.getElementById('calc-weight').value) || 0;
    const height = parseFloat(document.getElementById('calc-height').value) || 0;
    const activity = parseFloat(document.getElementById('calc-activity').value);
    const goal = document.getElementById('calc-goal').value;

    let bmr = 0;
    if (gender === 'male') {
      bmr = 10 * weight + 6.25 * height - 5 * age + 5;
    } else {
      bmr = 10 * weight + 6.25 * height - 5 * age - 161;
    }

    const tdee = Math.round(bmr * activity);
    let targetCalories = tdee;

    if (goal === 'cut') targetCalories -= 500;
    else if (goal === 'bulk') targetCalories += 500;

    let pPercent = 0.3, cPercent = 0.4, fPercent = 0.3;
    if (goal === 'cut') { pPercent = 0.4; cPercent = 0.3; fPercent = 0.3; }
    else if (goal === 'bulk') { pPercent = 0.25; cPercent = 0.5; fPercent = 0.25; }

    const protein = Math.round((targetCalories * pPercent) / 4);
    const carbs = Math.round((targetCalories * cPercent) / 4);
    const fats = Math.round((targetCalories * fPercent) / 9);

    document.getElementById('calc-calories').innerText = targetCalories > 0 ? targetCalories : 0;
    document.getElementById('calc-protein').innerText = `${protein > 0 ? protein : 0}g`;
    document.getElementById('calc-carbs').innerText = `${carbs > 0 ? carbs : 0}g`;
    document.getElementById('calc-fats').innerText = `${fats > 0 ? fats : 0}g`;
  }
};

window.app = app;
document.addEventListener('DOMContentLoaded', () => app.init());
