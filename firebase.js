<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>Daily Operations Log - Toshka Stations - I&C Dept</title>
  <style>
    :root {
      --bg-dark: #061120;
      --bg-secondary: #0b1c34;
      --card-bg: #0e2341;
      --card-elevated: #142f57;
      --primary-color: #0ea5e9;
      --primary-hover: #0284c7;
      --secondary-color: #38bdf8;
      --text-color: #f0f9ff;
      --text-muted: #94a3b8;
      --border-color: #1d3a63;
      --open-bg: rgba(14, 165, 233, 0.18);
      --open-text: #7dd3fc;
      --closed-bg: rgba(16, 185, 129, 0.16);
      --closed-text: #6ee7b7;
      --hw-bg: rgba(99, 102, 241, 0.22);
      --hw-text: #a5b4fc;
      --spares-bg: rgba(249, 115, 22, 0.22);
      --spares-text: #fdba74;
    }

    * {
      box-sizing: border-box;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    }

    html, body {
      width: 100%;
      max-width: 100vw;
      overflow-x: hidden;
      background-color: var(--bg-dark);
      color: var(--text-color);
      margin: 0;
      padding: 0;
    }

    body {
      padding: 16px;
      background-image: radial-gradient(circle at top right, rgba(14, 165, 233, 0.14), transparent 45%);
    }

    .container {
      width: 100%;
      max-width: 1280px;
      margin: 0 auto;
    }

    /* Header Section */
    .header-panel {
      background: linear-gradient(135deg, var(--card-bg) 0%, var(--bg-secondary) 100%);
      border-radius: 14px;
      padding: 20px;
      margin-bottom: 18px;
      display: flex;
      align-items: center;
      gap: 22px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38);
      border: 1px solid var(--border-color);
    }

    .header-img {
      width: 135px;
      height: 115px;
      border-radius: 10px;
      object-fit: cover;
      flex-shrink: 0;
      border: 2px solid rgba(56, 189, 248, 0.35);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.45);
    }

    .header-text {
      flex: 1;
      min-width: 0;
      text-align: center;
    }

    .header-text h1 {
      margin: 0 0 6px 0;
      color: var(--secondary-color);
      font-size: 26px;
      font-weight: 700;
      line-height: 1.25;
    }

    .header-text h3 {
      margin: 0 0 12px 0;
      color: var(--text-muted);
      font-size: 17px;
      font-weight: 600;
    }

    .supervisors {
      display: flex;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 13px;
      font-weight: 600;
    }

    .supervisor-tag {
      background: rgba(14, 165, 233, 0.14);
      padding: 6px 14px;
      border-radius: 20px;
      color: var(--open-text);
      border: 1px solid rgba(56, 189, 248, 0.3);
    }

    /* KPI Section */
    .kpi-container {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
      margin-bottom: 18px;
    }

    .kpi-card {
      background: var(--card-bg);
      padding: 16px;
      border-radius: 12px;
      text-align: center;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.3);
      border: 1px solid var(--border-color);
    }

    .kpi-card h4 {
      margin: 0 0 8px 0;
      color: var(--text-muted);
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 600;
    }

    .kpi-value {
      font-size: 28px;
      font-weight: 700;
      color: var(--secondary-color);
    }

    /* Form & Table Panels */
    .form-panel, .table-panel {
      background: var(--card-bg);
      padding: 22px;
      border-radius: 14px;
      margin-bottom: 18px;
      box-shadow: 0 8px 22px rgba(0, 0, 0, 0.35);
      border: 1px solid var(--border-color);
      width: 100%;
    }

    .form-panel h2 {
      margin-top: 0;
      color: var(--secondary-color);
      font-size: 19px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 12px;
      margin-bottom: 18px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 14px;
    }

    .form-group {
      min-width: 0;
    }

    .form-group.span-2 {
      grid-column: span 2;
    }

    .form-group.span-4 {
      grid-column: span 4;
    }

    label {
      display: block;
      margin-bottom: 6px;
      font-size: 13px;
      font-weight: 600;
      color: var(--text-color);
    }

    input, select, textarea {
      width: 100%;
      max-width: 100%;
      padding: 10px 12px;
      border: 1px solid var(--border-color);
      border-radius: 8px;
      font-size: 14px;
      background-color: var(--bg-secondary);
      color: var(--text-color);
      transition: border-color 0.2s, background-color 0.2s;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--primary-color);
      background-color: var(--card-elevated);
    }

    textarea {
      height: 76px;
      resize: vertical;
    }

    .form-actions {
      grid-column: span 4;
      margin-top: 6px;
    }

    .form-actions button {
      background: linear-gradient(135deg, var(--primary-color), var(--primary-hover));
      color: white;
      padding: 13px 24px;
      border: none;
      border-radius: 8px;
      font-size: 16px;
      font-weight: bold;
      cursor: pointer;
      width: 100%;
      transition: opacity 0.2s;
    }

    .form-actions button:hover {
      opacity: 0.94;
    }

    /* Table Header & Filters */
    .table-header-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 12px;
      border-bottom: 1px solid var(--border-color);
      padding-bottom: 14px;
      margin-bottom: 18px;
    }

    .table-header-bar h2 {
      margin: 0;
      color: var(--secondary-color);
      font-size: 19px;
    }

    .filters {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
    }

    .filters input[type="date"],
    .filters input[type="text"] {
      width: 155px;
      padding: 8px 10px;
      font-size: 13px;
    }

    .toolbar-btn {
      padding: 8px 13px;
      font-size: 13px;
      font-weight: 600;
      border-radius: 7px;
      border: 1px solid transparent;
      cursor: pointer;
      color: #ffffff;
      transition: opacity 0.2s;
      white-space: nowrap;
    }

    .toolbar-btn:hover {
      opacity: 0.9;
    }

    .btn-all {
      background-color: #1e3a5f;
      border-color: #2b5282;
    }

    .btn-excel {
      background-color: #0d9488;
    }

    .btn-csv {
      background-color: #2563eb;
    }

    .btn-print {
      background-color: var(--primary-hover);
    }

    .table-responsive {
      width: 100%;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
      border-radius: 8px;
      border: 1px solid var(--border-color);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      min-width: 1060px;
      text-align: left;
      font-size: 13px;
    }

    th {
      background-color: var(--bg-secondary);
      color: var(--secondary-color);
      padding: 13px 10px;
      border-bottom: 1px solid var(--border-color);
      font-weight: 600;
      white-space: nowrap;
    }

    td {
      padding: 12px 10px;
      border-bottom: 1px solid rgba(29, 58, 99, 0.65);
      vertical-align: middle;
      color: var(--text-color);
    }

    tr:hover {
      background-color: rgba(14, 165, 233, 0.06);
    }

    .badge {
      padding: 5px 10px;
      border-radius: 15px;
      font-size: 12px;
      font-weight: 600;
      display: inline-block;
      text-align: center;
      white-space: nowrap;
    }

    .status-open {
      background-color: var(--open-bg);
      color: var(--open-text);
      border: 1px solid rgba(125, 211, 252, 0.35);
    }

    .status-closed {
      background-color: var(--closed-bg);
      color: var(--closed-text);
      border: 1px solid rgba(110, 231, 183, 0.35);
    }

    .type-hw {
      background-color: var(--hw-bg);
      color: var(--hw-text);
      border: 1px solid rgba(165, 180, 252, 0.3);
    }

    .type-spares {
      background-color: var(--spares-bg);
      color: var(--spares-text);
      border: 1px solid rgba(253, 186, 116, 0.3);
    }

    .action-btn {
      padding: 6px 11px;
      border-radius: 6px;
      border: none;
      font-size: 12px;
      cursor: pointer;
      font-weight: 600;
      color: white;
      transition: opacity 0.2s;
      white-space: nowrap;
    }

    .action-btn:hover {
      opacity: 0.9;
    }

    .btn-close {
      background-color: #059669;
    }

    .btn-delete {
      background-color: #e11d48;
      margin-left: 6px;
    }

    @media (max-width: 900px) {
      .kpi-container {
        grid-template-columns: repeat(2, 1fr);
      }
      .form-grid {
        grid-template-columns: repeat(2, 1fr);
      }
      .form-group.span-4,
      .form-actions {
        grid-column: span 2;
      }
    }

    @media (max-width: 640px) {
      body {
        padding: 10px;
      }

      .header-panel {
        flex-direction: column;
        text-align: center;
        padding: 16px;
        gap: 14px;
      }

      .header-img {
        width: 100%;
        max-width: 280px;
        height: 150px;
      }

      .header-text h1 {
        font-size: 20px;
      }

      .header-text h3 {
        font-size: 14px;
      }

      .kpi-container {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
      }

      .kpi-card {
        padding: 12px 10px;
      }

      .kpi-value {
        font-size: 22px;
      }

      .form-panel,
      .table-panel {
        padding: 16px 14px;
        border-radius: 12px;
      }

      .form-grid {
        grid-template-columns: 1fr;
        gap: 12px;
      }

      .form-group.span-2,
      .form-group.span-4,
      .form-actions {
        grid-column: span 1;
      }

      .filters {
        width: 100%;
      }

      .filters input[type="date"],
      .filters input[type="text"] {
        flex: 1 1 calc(50% - 4px);
        min-width: 120px;
        width: auto;
      }

      .toolbar-btn {
        flex: 1 1 auto;
        text-align: center;
      }
    }

    @media print {
      body {
        background: white !important;
        color: #0f172a !important;
        padding: 0;
      }
      .form-panel,
      .action-btn,
      .print-hide {
        display: none !important;
      }
      .container {
        max-width: 100%;
        margin: 0;
      }
      .header-panel,
      .table-panel,
      .kpi-card {
        background: white !important;
        color: #0f172a !important;
        box-shadow: none !important;
        border: 1px solid #cbd5e1 !important;
      }
      th {
        background: #f1f5f9 !important;
        color: #0f172a !important;
      }
      td {
        color: #0f172a !important;
      }
    }
  </style>
</head>
<body>

  <div class="container">
    <div class="header-panel">
      <img
        id="headerBannerImg"
        src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80"
        alt="Industrial Control and Pump Station"
        class="header-img"
      >
      <div class="header-text">
        <h1>Daily Operations Log - Toshka Stations</h1>
        <h3>Instrumentation & Control Department</h3>
        <div class="supervisors">
          <span class="supervisor-tag">Supervisor: Mahmoud Hamdan</span>
          <span class="supervisor-tag">Supervisor: Ahmed Nour</span>
        </div>
      </div>
    </div>

    <div class="kpi-container">
      <div class="kpi-card"><h4>Total Tasks</h4><div id="kpiTotal" class="kpi-value">0</div></div>
      <div class="kpi-card"><h4>Open</h4><div id="kpiOpen" class="kpi-value">0</div></div>
      <div class="kpi-card"><h4>Closed</h4><div id="kpiClosed" class="kpi-value">0</div></div>
      <div class="kpi-card"><h4>Tasks Today</h4><div id="kpiToday" class="kpi-value">0</div></div>
    </div>

    <div class="form-panel print-hide">
      <h2>Log New Task / Fault</h2>
      <form id="workForm">
        <div class="form-grid">
          <div class="form-group">
            <label for="startDate">Start Date *</label>
            <input type="date" id="startDate" required>
          </div>
          <div class="form-group">
            <label for="endDate">End Date *</label>
            <input type="date" id="endDate" required>
          </div>
          <div class="form-group">
            <label for="zoneName">Zone *</label>
            <input type="text" id="zoneName" required>
          </div>
          <div class="form-group">
            <label for="stationName">Station *</label>
            <input type="text" id="stationName" required>
          </div>

          <div class="form-group span-2">
            <label for="locationDetailed">Location Detailed *</label>
            <input type="text" id="locationDetailed" required>
          </div>
          <div class="form-group span-2">
            <label for="equipmentName">Equipment *</label>
            <input type="text" id="equipmentName" required>
          </div>

          <div class="form-group">
            <label for="faultStatus">Status *</label>
            <select id="faultStatus">
              <option value="Open">Open</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div class="form-group">
            <label for="issueType">Issue Type *</label>
            <select id="issueType">
              <option value="Hardware">Hardware</option>
              <option value="Spare Parts">Spare Parts</option>
            </select>
          </div>
          <div class="form-group span-2">
            <label for="technicianName">Technician *</label>
            <input type="text" id="technicianName" required>
          </div>

          <div class="form-group span-4">
            <label for="faultDescription">Description of Fault / Problem *</label>
            <textarea id="faultDescription" required></textarea>
          </div>
          <div class="form-group span-4" id="actionTakenGroup" style="display: none;">
            <label for="actionTaken">Actions Taken *</label>
            <textarea id="actionTaken"></textarea>
          </div>

          <div class="form-actions">
            <button type="submit">Submit Record</button>
          </div>
        </div>
      </form>
    </div>

    <div class="table-panel">
      <div class="table-header-bar">
        <h2>Daily Operations Log</h2>
        <div class="filters print-hide">
          <input type="date" id="filterDate" title="Filter by End Date">
          <button type="button" class="toolbar-btn btn-all" id="allDatesBtn">All Dates</button>
          <input type="text" id="filterSearch" placeholder="Search...">
          <button type="button" class="toolbar-btn btn-excel" id="exportExcelBtn">Export Excel</button>
          <button type="button" class="toolbar-btn btn-csv" id="exportCsvBtn">Export CSV</button>
          <button type="button" class="toolbar-btn btn-print" id="printBtn">Print</button>
        </div>
      </div>

      <div class="table-responsive">
        <table>
          <thead>
            <tr>
              <th>Dates</th>
              <th>Zone/Station</th>
              <th>Location</th>
              <th>Equipment</th>
              <th>Fault</th>
              <th>Tech</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action Taken</th>
              <th class="print-hide">Control</th>
            </tr>
          </thead>
          <tbody id="recordsBody"></tbody>
        </table>
      </div>
    </div>
  </div>

  <script>
    (function() {
      const CONFIG = {
        storageKey: "toshka_ic_dark_records_v2"
      };

      let records = [];
      let isShowingAllDates = false;

      function getTodayDate() {
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        return new Date(now.getTime() - offset).toISOString().split('T')[0];
      }

      function escapeHTML(str) {
        return String(str ?? '').replace(/[&<>"']/g, function(m) {
          return {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
          }[m];
        });
      }

      function toggleCloseActions() {
        const statusEl = document.getElementById('faultStatus');
        const g = document.getElementById('actionTakenGroup');
        const a = document.getElementById('actionTaken');
        if (!statusEl || !g || !a) return;

        if (statusEl.value === 'Closed') {
          g.style.display = 'block';
          a.required = true;
        } else {
          g.style.display = 'none';
          a.required = false;
          a.value = '';
        }
      }

      function saveRecords() {
        try {
          localStorage.setItem(CONFIG.storageKey, JSON.stringify(records));
        } catch (err) {
          console.warn('Storage unavailable:', err);
        }
      }

      function loadRecords() {
        try {
          const raw = localStorage.getItem(CONFIG.storageKey);
          records = raw ? JSON.parse(raw) : [];
          if (!Array.isArray(records)) records = [];
        } catch (err) {
          records = [];
        }
      }

      function closeRecord(id) {
        const r = records.find(item => item.id === id);
        if (r) {
          const act = prompt("Enter action taken to close fault:");
          if (act && act.trim()) {
            r.status = 'Closed';
            r.actionTaken = act.trim();
            saveRecords();
            filterRecords();
          }
        }
      }

      function deleteRecord(id) {
        if (confirm('Delete this record permanently?')) {
          records = records.filter(item => item.id !== id);
          saveRecords();
          filterRecords();
        }
      }

      function updateKPIs() {
        const today = getTodayDate();
        let open = 0;
        let closed = 0;
        let todayCount = 0;

        records.forEach(r => {
          if (r.status === 'Open') open++;
          if (r.status === 'Closed') closed++;
          if (r.endDate === today || r.startDate === today) todayCount++;
        });

        document.getElementById('kpiTotal').innerText = records.length;
        document.getElementById('kpiOpen').innerText = open;
        document.getElementById('kpiClosed').innerText = closed;
        document.getElementById('kpiToday').innerText = todayCount;
      }

      function renderTable(dataToRender) {
        const list = dataToRender || records;
        const tbody = document.getElementById('recordsBody');
        tbody.innerHTML = '';

        list.forEach(r => {
          const tr = document.createElement('tr');
          const typeClass = r.issueType === 'Hardware' ? 'type-hw' : 'type-spares';
          const statusClass = r.status === 'Closed' ? 'status-closed' : 'status-open';

          tr.innerHTML = `
            <td>${escapeHTML(r.startDate)}<br><small style="color:var(--text-muted)">to ${escapeHTML(r.endDate)}</small></td>
            <td><strong>${escapeHTML(r.zone)}</strong><br>${escapeHTML(r.station)}</td>
            <td>${escapeHTML(r.location)}</td>
            <td>${escapeHTML(r.equipment)}</td>
            <td>${escapeHTML(r.description)}</td>
            <td>${escapeHTML(r.technician)}</td>
            <td><span class="badge ${typeClass}">${escapeHTML(r.issueType)}</span></td>
            <td><span class="badge ${statusClass}">${escapeHTML(r.status)}</span></td>
            <td>${escapeHTML(r.actionTaken)}</td>
            <td class="print-hide"></td>
          `;

          const ctrlCell = tr.querySelector('td.print-hide');
          if (r.status !== 'Closed') {
            const doneBtn = document.createElement('button');
            doneBtn.type = 'button';
            doneBtn.className = 'action-btn btn-close';
            doneBtn.textContent = 'Done';
            doneBtn.addEventListener('click', () => closeRecord(r.id));
            ctrlCell.appendChild(doneBtn);
          }

          const delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'action-btn btn-delete';
          delBtn.textContent = 'Delete';
          delBtn.addEventListener('click', () => deleteRecord(r.id));
          ctrlCell.appendChild(delBtn);

          tbody.appendChild(tr);
        });

        updateKPIs();
      }

      function showAllRecords() {
        isShowingAllDates = true;
        document.getElementById('filterDate').value = '';
        filterRecords();
      }

      function getFilteredList() {
        const dateInput = document.getElementById('filterDate');
        const dateVal = dateInput.value;
        if (dateVal) {
          isShowingAllDates = false;
        }
        const searchVal = document.getElementById('filterSearch').value.trim().toLowerCase();

        return records.filter(r => {
          const matchesDate = isShowingAllDates || !dateVal || r.endDate === dateVal;
          const matchesSearch = !searchVal ||
            (r.station || '').toLowerCase().includes(searchVal) ||
            (r.zone || '').toLowerCase().includes(searchVal) ||
            (r.location || '').toLowerCase().includes(searchVal) ||
            (r.equipment || '').toLowerCase().includes(searchVal) ||
            (r.technician || '').toLowerCase().includes(searchVal) ||
            (r.description || '').toLowerCase().includes(searchVal) ||
            (r.actionTaken || '').toLowerCase().includes(searchVal) ||
            (r.status || '').toLowerCase().includes(searchVal) ||
            (r.issueType || '').toLowerCase().includes(searchVal);
          return matchesDate && matchesSearch;
        });
      }

      function filterRecords() {
        renderTable(getFilteredList());
      }

      function exportExcel() {
        const data = getFilteredList();
        if (data.length === 0) {
          alert("No data to export.");
          return;
        }

        const headers = [
          "Start Date", "End Date", "Zone", "Station", "Location",
          "Equipment", "Status", "Issue Type", "Technician",
          "Description", "Action Taken"
        ];

        let tableHTML = `
          <html xmlns:
