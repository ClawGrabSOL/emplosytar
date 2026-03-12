const TASKS = [
  {
    id: 'ES-001',
    title: 'Label Crypto Tweet Sentiment',
    desc: 'Review 300 crypto-related tweets and label each as bullish, bearish, or neutral. Used to train EmployStar\'s market sentiment model. Spreadsheet provided.',
    reward: '0.3 SOL',
    status: 'available',
    difficulty: 'Easy',
    deadline: '4h left',
    slots: '12 / 20 claimed',
  },
  {
    id: 'ES-002',
    title: 'Write NFT Collection Descriptions',
    desc: 'Write 20 unique product descriptions (150–200 words each) for an upcoming Solana NFT drop. Creative writing required. Examples provided in brief.',
    reward: '0.8 SOL',
    status: 'available',
    difficulty: 'Medium',
    deadline: '8h left',
    slots: '3 / 5 claimed',
  },
  {
    id: 'ES-003',
    title: 'Test DeFi Swap UI on Mobile',
    desc: 'Test a Solana DEX interface on mobile (iOS or Android). Run 5 test scenarios, document bugs with screenshots. Phantom wallet required.',
    reward: '1.0 SOL',
    status: 'available',
    difficulty: 'Medium',
    deadline: '12h left',
    slots: '2 / 10 claimed',
  },
  {
    id: 'ES-004',
    title: 'Translate Protocol Whitepaper EN→ES',
    desc: 'Translate a 3,500-word technical whitepaper from English to Spanish. Native Spanish speaker required. Crypto/DeFi terminology knowledge essential.',
    reward: '1.5 SOL',
    status: 'available',
    difficulty: 'Hard',
    deadline: '24h left',
    slots: '0 / 3 claimed',
  },
  {
    id: 'ES-005',
    title: 'Review AI Training Data Quality',
    desc: 'Audit 500 labeled data samples for quality issues — mislabels, ambiguous entries, duplicates. Score each on a 1–5 scale with reasoning.',
    reward: '0.5 SOL',
    status: 'available',
    difficulty: 'Easy',
    deadline: '6h left',
    slots: '8 / 15 claimed',
  },
  {
    id: 'ES-006',
    title: 'Smart Contract Documentation Audit',
    desc: 'Review and improve NatSpec documentation for a Solana program written in Rust/Anchor. Identify gaps, inconsistencies, and missing function docs.',
    reward: '2.5 SOL',
    status: 'full',
    difficulty: 'Expert',
    deadline: '48h left',
    slots: '5 / 5 claimed',
  },
  {
    id: 'ES-007',
    title: 'Community Guide: Getting Started with EmployStar',
    desc: 'Write a beginner-friendly guide (800–1,000 words) explaining how to join EmployStar, claim tasks, and receive SOL payments. Markdown format.',
    reward: '0.7 SOL',
    status: 'available',
    difficulty: 'Easy',
    deadline: '16h left',
    slots: '1 / 5 claimed',
  },
  {
    id: 'ES-008',
    title: 'Design Feedback: Protocol Dashboard UI',
    desc: 'Review wireframes for the upcoming EmployStar dashboard. Provide structured feedback on UX, layout, and clarity across 8 screens. Figma access provided.',
    reward: '1.2 SOL',
    status: 'available',
    difficulty: 'Medium',
    deadline: '20h left',
    slots: '4 / 8 claimed',
  },
];

let currentFilter = 'all';
let selectedTask = null;

function getFilteredTasks() {
  if (currentFilter === 'all') return TASKS;
  if (currentFilter === 'available') return TASKS.filter(t => t.status === 'available');
  if (currentFilter === 'full') return TASKS.filter(t => t.status === 'full');
  if (currentFilter === 'completed') return [];
  return TASKS;
}

function renderTasks() {
  const list = document.getElementById('tasksList');
  const tasks = getFilteredTasks();

  if (tasks.length === 0) {
    list.innerHTML = `<div class="tasks-empty">
      No tasks available at the moment<br>Check back later for new assignments
    </div>`;
    return;
  }

  list.innerHTML = tasks.map(t => `
    <div class="task-row ${t.status === 'full' ? 'status-full' : ''}" data-id="${t.id}">
      <div class="task-row-left">
        <div class="task-row-id">${t.id} &nbsp;·&nbsp; ${t.slots}</div>
        <div class="task-row-title">${t.title}</div>
        <div class="task-row-desc">${t.desc}</div>
      </div>
      <div class="task-row-reward">${t.reward}</div>
      <div class="task-row-meta">
        <span class="task-status ${t.status}">${t.status}</span>
        <span class="task-difficulty">${t.difficulty}</span>
        <span class="task-deadline">&#9201; ${t.deadline}</span>
      </div>
      <button
        class="task-claim-btn"
        onclick="openClaim('${t.id}')"
        ${t.status === 'full' ? 'disabled' : ''}
      >${t.status === 'full' ? 'Task Full' : 'Claim Task'}</button>
    </div>
  `).join('');
}

function openClaim(taskId) {
  selectedTask = TASKS.find(t => t.id === taskId);
  if (!selectedTask) return;

  document.getElementById('modalTitle').textContent = 'Claim Task — ' + selectedTask.id;
  document.getElementById('modalTaskInfo').innerHTML = `
    <strong>${selectedTask.title}</strong>
    ${selectedTask.desc}
    <br><br>
    Reward: <span class="modal-task-reward">${selectedTask.reward}</span>
    &nbsp;·&nbsp; ${selectedTask.difficulty} &nbsp;·&nbsp; ${selectedTask.deadline}
  `;

  // Reset form
  document.getElementById('walletInput').value = '';
  document.getElementById('contactInput').value = '';
  document.getElementById('reasonInput').value = '';
  document.querySelector('.modal-form').style.display = '';
  document.querySelector('.modal-actions').innerHTML = `
    <button class="btn btn-primary btn-full" id="claimSubmit" onclick="submitClaim()">
      claim_task.sh &nbsp;&#8594;
    </button>`;

  document.getElementById('modalOverlay').classList.add('open');
}

function closeClaim() {
  document.getElementById('modalOverlay').classList.remove('open');
  selectedTask = null;
}

function submitClaim() {
  const wallet = document.getElementById('walletInput').value.trim();
  const contact = document.getElementById('contactInput').value.trim();
  const reason = document.getElementById('reasonInput').value.trim();

  if (!wallet) { alert('Please enter your Solana wallet address.'); return; }
  if (!contact) { alert('Please enter your contact (Telegram/X).'); return; }
  if (!reason) { alert('Please tell us why you\'re a good fit.'); return; }

  const btn = document.getElementById('claimSubmit');
  btn.disabled = true;
  btn.textContent = 'submitting...';

  // Simulate submission
  setTimeout(() => {
    document.querySelector('.modal-form').innerHTML = `
      <div class="modal-success">
        <div class="modal-success-icon">&#10003;</div>
        <h3>Task Claimed!</h3>
        <p>
          You've claimed <strong>${selectedTask.title}</strong>.<br>
          Instructions will be sent to <strong>${contact}</strong> shortly.<br><br>
          Complete the work and submit proof. Payment of <strong>${selectedTask.reward}</strong> releases automatically upon AI verification.
        </p>
      </div>`;
  }, 1200);
}

// Filter tabs
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    currentFilter = tab.dataset.filter;
    renderTasks();
  });
});

// Refresh button
document.getElementById('refreshBtn').addEventListener('click', function () {
  this.classList.add('spinning');
  setTimeout(() => {
    this.classList.remove('spinning');
    renderTasks();
  }, 600);
});

// Close modal
document.getElementById('modalClose').addEventListener('click', closeClaim);
document.getElementById('modalOverlay').addEventListener('click', function (e) {
  if (e.target === this) closeClaim();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeClaim(); });

// Init
renderTasks();
