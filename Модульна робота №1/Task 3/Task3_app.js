$(document).ready(function () {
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

  const $trainTableBody = $('#train-table-body');
  const $trackGridContainer = $('#track-grid-container');
  const $addTrainForm = $('#add-train-form');
  const $newTrainNameInput = $('#new-train-name');
  const $newTrainRouteInput = $('#new-train-route');
  const $addTrackForm = $('#add-track-form');
  const $newTrackSectionInput = $('#new-track-section');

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
    const statusClass = getTrainStatusClass(train.status);
    return $(`
      <tr>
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
      </tr>
    `);
  }

  function createTrackCard(track) {
    const conditionClass = getTrackConditionClass(track.condition);
    return $(`
      <div class="track-card ${conditionClass}">
        <h3>Ділянка: ${track.section}</h3>
        <p>Стан: ${track.condition}</p>
        <select class="status-select" data-id="${track.id}">
          <option value="Good" ${track.condition === 'Good' ? 'selected' : ''}>Добра</option>
          <option value="Maintenance" ${track.condition === 'Maintenance' ? 'selected' : ''}>Обслуговування</option>
          <option value="Damaged" ${track.condition === 'Damaged' ? 'selected' : ''}>Пошкоджена</option>
        </select>
      </div>
    `);
  }

  function renderTrainTable() {
    $trainTableBody.empty();
    trains.forEach((train) => {
      $trainTableBody.append(createTrainRow(train));
    });
  }

  function renderTrackGrid() {
    $trackGridContainer.empty();
    tracks.forEach((track) => {
      $trackGridContainer.append(createTrackCard(track));
    });
  }

  $addTrainForm.on('submit', (e) => {
    e.preventDefault();
    const name = $newTrainNameInput.val().trim();
    const route = $newTrainRouteInput.val().trim();

    if (!name || !route) return;

    const newTrain = {
      id: Date.now(),
      name,
      route,
      status: 'On Time',
      delay: 0,
    };

    trains.push(newTrain);
    $trainTableBody.append(createTrainRow(newTrain));
    $addTrainForm[0].reset();
  });

  $addTrackForm.on('submit', (e) => {
    e.preventDefault();
    const section = $newTrackSectionInput.val().trim();

    if (!section) return;

    const newTrack = {
      id: Date.now(),
      section,
      condition: 'Good',
    };

    tracks.push(newTrack);
    $trackGridContainer.append(createTrackCard(newTrack));
    $addTrackForm[0].reset();
  });

  $trainTableBody.on('change', '.status-select', function () {
    const trainId = parseInt($(this).data('id'), 10);
    const newStatus = $(this).val();

    trains = trains.map((train) => {
      if (train.id === trainId) {
        const newDelay = (newStatus !== 'Delayed') ? 0 : train.delay || 15;
        return { ...train, status: newStatus, delay: newDelay };
      }
      return train;
    });

    renderTrainTable();
  });

  $trackGridContainer.on('change', '.status-select', function () {
    const trackId = parseInt($(this).data('id'), 10);
    const newCondition = $(this).val();

    tracks = tracks.map((track) =>
      track.id === trackId ? { ...track, condition: newCondition } : track
    );
    
    renderTrackGrid();
  });

  renderTrainTable();
  renderTrackGrid();
});