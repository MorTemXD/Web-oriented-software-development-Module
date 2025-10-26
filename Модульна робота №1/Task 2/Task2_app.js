document.addEventListener('DOMContentLoaded', () => {
  let trains = [
    { id: 1, name: 'IC 715', route: 'Київ - Львів', status: 'On Time', delay: 0 },
    { id: 2, name: 'IC 738', route: 'Запоріжжя - Київ', status: 'Delayed', delay: 45 },
    { id: 3, name: 'RE 081', route: 'Одеса - Харків', status: 'On Time', delay: 0 },
  ];

  let tracks = [
    { id: 101, section: 'A1 (Київ-Пас.)', condition: 'Good' },
    { id: 102, section: 'A2 (Київ-Пас.)', condition: 'Good' },
    { id: 103, section: 'B1 (Фастів)', condition: 'Maintenance' },
  ];

  const trainTableBody = document.getElementById('train-table-body');
  const trackGridContainer = document.getElementById('track-grid-container');
  const addTrainForm = document.getElementById('add-train-form');
  const newTrainNameInput = document.getElementById('new-train-name');
  const newTrainRouteInput = document.getElementById('new-train-route');
  const addTrackForm = document.getElementById('add-track-form');
  const newTrackSectionInput = document.getElementById('new-track-section');

  const getTrainStatusClass = (status) => {
    if (status === 'Delayed') return 'status-delayed';
    if (status === 'On Time') return 'status-ontime';
    return '';
  };

  const getTrackConditionClass = (condition) => {
    if (condition === 'Maintenance') return 'status-maintenance';
    if (condition === 'Damaged') return 'status-damaged';
    return '';
  };

  function createTrainRow(train) {
    const tr = document.createElement('tr');
    const statusClass = getTrainStatusClass(train.status);
    
    tr.innerHTML = `
      <td>${train.name}</td>
      <td>${train.route}</td>
      <td class="${statusClass}">${train.status}</td>
      <td>${train.delay > 0 ? train.delay : '—'}</td>
      <td>
        <select class="status-select" data-id="${train.id}">
          <option value="On Time" ${train.status === 'On Time' ? 'selected' : ''}>Вчасно</option>
          <option value="Delayed" ${train.status === 'Delayed' ? 'selected' : ''}>Затримується</option>
          <option value="Arrived" ${train.status === 'Arrived' ? 'selected' : ''}>Прибув</option>
          <option value="Departed" ${train.status === 'Departed' ? 'selected' : ''}>Відправився</option>
        </select>
      </td>
    `;
    return tr;
  }

  function createTrackCard(track) {
    const card = document.createElement('div');
    const conditionClass = getTrackConditionClass(track.condition);
    card.className = `track-card ${conditionClass}`;
    
    card.innerHTML = `
      <h3>Ділянка: ${track.section}</h3>
      <p>Стан: ${track.condition}</p>
      <select class="status-select" data-id="${track.id}">
        <option value="Good" ${track.condition === 'Good' ? 'selected' : ''}>Добра</option>
        <option value="Maintenance" ${track.condition === 'Maintenance' ? 'selected' : ''}>Обслуговування</option>
        <option value="Damaged" ${track.condition === 'Damaged' ? 'selected' : ''}>Пошкоджена</option>
      </select>
    `;
    return card;
  }

  function renderTrainTable() {
    trainTableBody.innerHTML = '';
    trains.forEach((train) => {
      trainTableBody.appendChild(createTrainRow(train));
    });
  }

  function renderTrackGrid() {
    trackGridContainer.innerHTML = '';
    tracks.forEach((track) => {
      trackGridContainer.appendChild(createTrackCard(track));
    });
  }

  function handleAddTrain(e) {
    e.preventDefault();
    const name = newTrainNameInput.value.trim();
    const route = newTrainRouteInput.value.trim();

    if (!name || !route) return;

    const newTrain = {
      id: Date.now(),
      name,
      route,
      status: 'On Time',
      delay: 0,
    };

    trains.push(newTrain);
    trainTableBody.appendChild(createTrainRow(newTrain));
    addTrainForm.reset();
  }

  function handleAddTrack(e) {
    e.preventDefault();
    const section = newTrackSectionInput.value.trim();

    if (!section) return;

    const newTrack = {
      id: Date.now(),
      section,
      condition: 'Good',
    };

    tracks.push(newTrack);
    trackGridContainer.appendChild(createTrackCard(newTrack));
    addTrackForm.reset();
  }

  function handleTrainUpdate(e) {
    if (!e.target.classList.contains('status-select')) return;

    const trainId = parseInt(e.target.dataset.id, 10);
    const newStatus = e.target.value;

    trains = trains.map((train) => {
      if (train.id === trainId) {
        const newDelay = (newStatus !== 'Delayed') ? 0 : train.delay || 15;
        return { ...train, status: newStatus, delay: newDelay };
      }
      return train;
    });

    renderTrainTable();
  }

  function handleTrackUpdate(e) {
    if (!e.target.classList.contains('status-select')) return;

    const trackId = parseInt(e.target.dataset.id, 10);
    const newCondition = e.target.value;

    tracks = tracks.map((track) =>
      track.id === trackId ? { ...track, condition: newCondition } : track
    );
    
    renderTrackGrid();
  }

  function init() {
    addTrainForm.addEventListener('submit', handleAddTrain);
    addTrackForm.addEventListener('submit', handleAddTrack);

    trainTableBody.addEventListener('change', handleTrainUpdate);
    trackGridContainer.addEventListener('change', handleTrackUpdate);

    renderTrainTable();
    renderTrackGrid();
  }

  init();
});