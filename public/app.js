// ==========================================================================
// مزاد أساطير الكرة - Complete Pro Engine
// (Solo vs AI, Pass & Play Local, Tournament Mode 3-8, and Online Multiplayer)
// ==========================================================================

const $ = id => document.getElementById(id);
const esc = str => (str || '').replace(/[&<>'"]/g, tag => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
}[tag] || tag));

// 11 Positions standard lineup (4-3-3 / 4-2-3-1 Formation) & Futsal 5-a-side
const FORMATION_POSITIONS = [
  'GK', 'RB', 'CB', 'CB', 'LB', 'CDM', 'CM', 'CAM', 'RW', 'LW', 'ST'
];
const FUTSAL_POSITIONS = ['GK', 'CB', 'CM', 'CAM', 'ST'];
let activePositions = FORMATION_POSITIONS;

let playersData = { players: [], coaches: [], positions: FORMATION_POSITIONS };
let socket = null;
let currentMode = 'LOCAL'; // 'LOCAL', 'SOLO', 'TOURNAMENT', 'ONLINE'
let myRole = 'A'; // 'A' or 'B'
let roomState = null;
let soundEnabled = true;

// Power-ups state & active effects
let powerUpsState = {
  A: { freeze: 1, steal: 1, cash: 1, discount: 1 },
  B: { freeze: 1, steal: 1, cash: 1, discount: 1 }
};
let activeRoundEffects = {
  freezeA: false,
  freezeB: false,
  discountA: false,
  discountB: false
};

// Tournament global state
let tournamentState = null;

// ==================== Live Stadium Audio & Sound Engine ====================
let audioCtx = null;
function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

// Generate realistic synthetic stadium crowd roar / cheering
function playCrowdNoise(duration = 1.4, intensity = 0.35, pitchShift = 1.0) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0.0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + (0.02 * white)) / 1.02;
      data[i] = lastOut * 3.8;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(550 * pitchShift, ctx.currentTime);
    filter.frequency.exponentialRampToValueAtTime(1100 * pitchShift, ctx.currentTime + duration * 0.4);
    filter.Q.value = 1.8;

    const gain = ctx.createGain();
    const now = ctx.currentTime;
    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(intensity, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    noise.start(now);
  } catch (e) {}
}

// Two-tone referee whistle
function playRefereeWhistle(bursts = 2) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    for (let b = 0; b < bursts; b++) {
      const start = ctx.currentTime + (b * 0.18);
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const gain = ctx.createGain();

      oscA.type = 'sine';
      oscA.frequency.setValueAtTime(2400, start);
      oscB.type = 'sine';
      oscB.frequency.setValueAtTime(2780, start);

      gain.gain.setValueAtTime(0.01, start);
      gain.gain.linearRampToValueAtTime(0.3, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.14);

      oscA.connect(gain);
      oscB.connect(gain);
      gain.connect(ctx.destination);

      oscA.start(start);
      oscA.stop(start + 0.15);
      oscB.start(start);
      oscB.stop(start + 0.15);
    }
  } catch (e) {}
}

// Master Sound Effects Dispatcher
function playSound(type) {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  try {
    if (type === 'bid') {
      // Crisp auction bid tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.09);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.09);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.09);

      // Light crowd murmur
      playCrowdNoise(0.7, 0.15, 0.9);
    }
    else if (type === 'high_bid') {
      // High stakes dramatic bid chord + crowd reaction
      const freqs = [523.25, 659.25, 783.99]; // C Major triad
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, now + (idx * 0.04));
        gain.gain.setValueAtTime(0.25, now + (idx * 0.04));
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + (idx * 0.04));
        osc.stop(now + 0.25);
      });
      playCrowdNoise(1.2, 0.35, 1.2);
    }
    else if (type === 'hammer') {
      // Heavy wooden auction gavel strike + table resonance + crowd applause
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(320, now);
      osc1.frequency.exponentialRampToValueAtTime(45, now + 0.12);
      gain1.gain.setValueAtTime(0.75, now);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.14);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(120, now);
      osc2.frequency.exponentialRampToValueAtTime(25, now + 0.35);
      gain2.gain.setValueAtTime(0.8, now);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now);
      osc2.stop(now + 0.38);

      // Stadium roar upon deal completion!
      playCrowdNoise(1.8, 0.45, 1.0);
    }
    else if (type === 'tick') {
      // Ticking timer heartbeat
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(800, now);
      osc.frequency.exponentialRampToValueAtTime(200, now + 0.04);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.04);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }
    else if (type === 'goal') {
      // Goal celebration: ref whistle + roaring crowd stadium eruption
      playRefereeWhistle(1);
      setTimeout(() => {
        playCrowdNoise(3.2, 0.6, 1.3);
      }, 100);
    }
    else if (type === 'whistle') {
      playRefereeWhistle(2);
    }
    else if (type === 'freeze') {
      // Sparkling ice freeze sound
      [1200, 1600, 2100, 2800].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + (idx * 0.05));
        gain.gain.setValueAtTime(0.2, now + (idx * 0.05));
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + (idx * 0.05));
        osc.stop(now + 0.35);
      });
    }
    else if (type === 'steal') {
      // Fast strike ninja swoosh
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(900, now);
      osc.frequency.exponentialRampToValueAtTime(150, now + 0.2);
      gain.gain.setValueAtTime(0.4, now);
      gain.gain.linearRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.2);
    }
    else if (type === 'cash') {
      // Golden coins cascading chime
      [800, 1000, 1250, 1600, 2000].forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f, now + (idx * 0.06));
        gain.gain.setValueAtTime(0.25, now + (idx * 0.06));
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + (idx * 0.06));
        osc.stop(now + 0.35);
      });
    }
    else if (type === 'discount') {
      // Energy shield hum
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.exponentialRampToValueAtTime(750, now + 0.25);
      gain.gain.setValueAtTime(0.3, now);
      gain.gain.linearRampToValueAtTime(0.01, now + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.25);
    }
  } catch (e) {}
}

// ==================== Sidebar Rounds Checklist ====================
function renderSidebarRounds(currentRoundIndex = 0) {
  const container = $('sidebarRoundsList');
  if (!container) return;

  const total = activePositions.length;
  $('sidebarRoundNo').textContent = Math.min(currentRoundIndex + 1, total);

  container.innerHTML = activePositions.map((pos, idx) => {
    let statusClass = '';
    let statusIcon = '⭕';

    if (idx < currentRoundIndex) {
      statusClass = 'done';
      statusIcon = '✔️';
    } else if (idx === currentRoundIndex) {
      statusClass = 'active-now';
      statusIcon = '🟢▶';
    }

    return `
      <div class="checklist-round-row ${statusClass}">
        <span class="r-no">${idx + 1}</span>
        <span class="r-pos">${pos}</span>
        <span class="status-icon">${statusIcon}</span>
      </div>
    `;
  }).join('');
}

// ==================== 2D Tactical Pitch Squads (11-Player & 5-a-side) ====================
function renderTacticalPitch(containerId, squad = []) {
  const pitch = $(containerId);
  if (!pitch) return;

  const isFutsal = activePositions.length === 5;
  const rows = isFutsal ? [
    { name: 'ATT', positions: ['ST'] },
    { name: 'MID', positions: ['CM', 'CAM'] },
    { name: 'DEF', positions: ['CB'] },
    { name: 'GK',  positions: ['GK'] }
  ] : [
    { name: 'ATT', positions: ['LW', 'ST', 'RW'] },
    { name: 'MID', positions: ['CM', 'CAM', 'CDM'] },
    { name: 'DEF', positions: ['LB', 'CB', 'CB', 'RB'] },
    { name: 'GK',  positions: ['GK'] }
  ];

  const squadPool = [...squad];

  pitch.innerHTML = rows.map(r => `
    <div class="pitch-formation-row" style="${isFutsal ? 'margin: 10px 0;' : ''}">
      ${r.positions.map(pPos => {
        const foundIdx = squadPool.findIndex(p => p.position === pPos);
        let player = null;
        if (foundIdx !== -1) {
          player = squadPool.splice(foundIdx, 1)[0];
        }

        if (player) {
          return `
            <div class="pitch-mini-card filled" title="${esc(player.name)} (${player.rating})">
              <span class="mini-rating">⚡${player.rating}</span>
              <img src="${player.image || ''}" onerror="this.src='https://images.weserv.nl/?url=https://avatar.iran.liara.run/public/boy?username=${encodeURIComponent(player.name)}'" />
              <span class="mini-name">${esc(player.name)}</span>
              <span class="mini-pos">${player.position}</span>
            </div>
          `;
        } else {
          return `
            <div class="pitch-mini-card">
              <span class="mini-pos" style="font-size:11px;">${pPos}</span>
            </div>
          `;
        }
      }).join('')}
    </div>
  `).join('');
}

// ==================== حساب الكيمياء والتناغم (Club & Nation Chemistry) ====================
function calculateSquadChemistry(squad = []) {
  if (!squad || !squad.length) return { score: 0, boostPower: 0, summaryText: 'بدون كيمياء', clubLinks: [], nationLinks: [] };

  const clubCounts = {};
  const nationCounts = {};

  squad.forEach(p => {
    const club = (p.club || '').split('/')[0].trim();
    if (club) clubCounts[club] = (clubCounts[club] || 0) + 1;
    if (p.flag) nationCounts[p.flag] = (nationCounts[p.flag] || 0) + 1;
  });

  let chemPoints = 0;
  const clubLinks = [];
  const nationLinks = [];

  for (const [club, count] of Object.entries(clubCounts)) {
    if (count >= 4) { chemPoints += 12; clubLinks.push(`رباعي ${club}`); }
    else if (count === 3) { chemPoints += 8; clubLinks.push(`ثلاثي ${club}`); }
    else if (count === 2) { chemPoints += 4; clubLinks.push(`ثنائي ${club}`); }
  }

  for (const [flag, count] of Object.entries(nationCounts)) {
    if (count >= 4) { chemPoints += 9; nationLinks.push(`رباعي ${flag}`); }
    else if (count === 3) { chemPoints += 6; nationLinks.push(`ثلاثي ${flag}`); }
    else if (count === 2) { chemPoints += 3; nationLinks.push(`ثنائي ${flag}`); }
  }

  chemPoints = Math.min(33, chemPoints);
  const boostPower = Math.round((chemPoints / 33) * 10);
  const allHighlights = [...clubLinks, ...nationLinks];

  return {
    score: chemPoints,
    boostPower,
    summaryText: allHighlights.length ? allHighlights.join(' · ') : 'كيمياء فردية متنوعة',
    clubLinks,
    nationLinks
  };
}

function updateChemistryUI() {
  const teamA = currentMode === 'ONLINE' ? roomState?.teamA : localGameState?.teamA;
  const teamB = currentMode === 'ONLINE' ? roomState?.teamB : localGameState?.teamB;

  const chemA = calculateSquadChemistry(teamA?.squad || []);
  const chemB = calculateSquadChemistry(teamB?.squad || []);

  if ($('chemValA')) $('chemValA').textContent = chemA.score;
  if ($('chemBoostA')) $('chemBoostA').textContent = `+${chemA.boostPower} باور`;

  if ($('chemValB')) $('chemValB').textContent = chemB.score;
  if ($('chemBoostB')) $('chemBoostB').textContent = `+${chemB.boostPower} باور`;
}

function checkLiveAuctionSynergy(player) {
  const alertEl = $('liveSynergyAlert');
  const textEl = $('liveSynergyText');
  if (!alertEl || !textEl || !player) return;

  const teamA = currentMode === 'ONLINE' ? roomState?.teamA : localGameState?.teamA;
  const teamB = currentMode === 'ONLINE' ? roomState?.teamB : localGameState?.teamB;

  const playerClub = (player.club || '').split('/')[0].trim();
  const playerFlag = player.flag;

  const matchAClub = (teamA?.squad || []).filter(p => (p.club || '').includes(playerClub)).length;
  const matchAFlag = (teamA?.squad || []).filter(p => p.flag === playerFlag).length;

  const matchBClub = (teamB?.squad || []).filter(p => (p.club || '').includes(playerClub)).length;
  const matchBFlag = (teamB?.squad || []).filter(p => p.flag === playerFlag).length;

  const alerts = [];
  if (matchAClub > 0 || matchAFlag > 0) {
    alerts.push(`🟢 ${teamA.name}: ربط كيمياء (+${matchAClub ? playerClub : playerFlag})`);
  }
  if (matchBClub > 0 || matchBFlag > 0) {
    alerts.push(`🔵 ${teamB.name}: ربط كيمياء (+${matchBClub ? playerClub : playerFlag})`);
  }

  if (alerts.length) {
    alertEl.classList.remove('hidden');
    textEl.textContent = alerts.join(' | ');
  } else {
    alertEl.classList.add('hidden');
  }
}

// ==================== Power-ups System (Cards & Powers) ====================
function updatePowerUpsUI() {
  const pA = powerUpsState.A;
  if ($('countFreeze')) $('countFreeze').textContent = pA.freeze;
  if ($('countSteal')) $('countSteal').textContent = pA.steal;
  if ($('countCash')) $('countCash').textContent = pA.cash;
  if ($('countDiscount')) $('countDiscount').textContent = pA.discount;

  $('pwrFreeze').disabled = pA.freeze <= 0;
  $('pwrSteal').disabled = pA.steal <= 0;
  $('pwrCash').disabled = pA.cash <= 0;
  $('pwrDiscount').disabled = pA.discount <= 0;
}

function triggerPowerUp(type) {
  if (currentMode === 'ONLINE') {
    alert('🃏 بطاقات القدرات الخارقة مفعلة في الأنماط الفردية والمحلية والبطولات!');
    return;
  }
  if (!localGameState) return;

  const pA = powerUpsState.A;
  if (pA[type] <= 0) return;

  pA[type]--;
  updatePowerUpsUI();
  playSound('powerup');

  if (type === 'freeze') {
    playSound('freeze');
    activeRoundEffects.freezeB = true;
    $('panelTeamB').classList.add('frozen-overlay');
    alert('❄️ تم تفعيل كرت التجميد! تم شل وتجميد المنافس لـ 4 ثوانٍ!');
    setTimeout(() => {
      activeRoundEffects.freezeB = false;
      $('panelTeamB').classList.remove('frozen-overlay');
    }, 4000);
  } else if (type === 'steal') {
    playSound('steal');
    alert('🥷 تم تفعيل كرت الخطف! خطفت اللاعب الحالي فوراً بسعر تفضيلي!');
    localGameState.highestBid = 5;
    handleLocalSurrender('A', 'steal');
  } else if (type === 'cash') {
    playSound('cash');
    localGameState.teamA.balance += 40;
    $('arenaBalanceA').textContent = localGameState.teamA.balance;
    alert('💰 حقيبة التمويل الفوري: تم إضافة +40M إلى ميزانيتك بنجاح!');
  } else if (type === 'discount') {
    playSound('discount');
    activeRoundEffects.discountA = true;
    alert('🛡️ تم تفعيل درع الخصم! ستحصل على خصم 50% من السعر النهائي إذا حسمت الصفقة!');
  }
}

// ==================== WebSocket Server Connection ====================
function initWebSocket() {
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}`;
  socket = new WebSocket(wsUrl);

  socket.onopen = () => {
    console.log('Connected to Football Auction AI WebSocket Server');
  };

  socket.onmessage = (event) => {
    try {
      const msg = JSON.parse(event.data);
      handleServerMessage(msg);
    } catch (e) {
      console.error('Error handling WebSocket message:', e);
    }
  };

  socket.onclose = () => {
    setTimeout(initWebSocket, 2000);
  };
}

function sendWsMessage(msgObj) {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(msgObj));
  } else {
    alert('⚠️ الاتصال بالسيرفر غير متاح حالياً!');
  }
}

function handleServerMessage(msg) {
  switch (msg.type) {
    case 'ROOM_CREATED':
      myRole = 'A';
      currentMode = 'ONLINE';
      roomState = msg.room;
      if (msg.room.matchFormat === '5' || msg.room.positions?.length === 5) {
        activePositions = FUTSAL_POSITIONS;
      } else {
        activePositions = FORMATION_POSITIONS;
      }
      $('setupModal').classList.add('hidden');
      $('arenaNameA').textContent = msg.room.teamA.name;
      $('pitchOwnerNameA').textContent = msg.room.teamA.name;
      $('arenaNameB').textContent = msg.room.teamB.name;
      $('pitchOwnerNameB').textContent = msg.room.teamB.name;
      $('localControlsA').classList.add('hidden');
      $('localControlsB').classList.add('hidden');
      $('liveBidControls').classList.remove('hidden');
      renderSidebarRounds(0);
      renderTacticalPitch('pitchSquadA', []);
      renderTacticalPitch('pitchSquadB', []);
      alert(`🎉 تم إنشاء الغرفة بنجاح!\nكود الغرفة للمشاركة مع صديقك: ${msg.code}`);
      break;

    case 'JOINED_ROOM':
      myRole = 'B';
      currentMode = 'ONLINE';
      roomState = msg.room;
      if (msg.room.matchFormat === '5' || msg.room.positions?.length === 5) {
        activePositions = FUTSAL_POSITIONS;
      } else {
        activePositions = FORMATION_POSITIONS;
      }
      $('setupModal').classList.add('hidden');
      $('arenaNameA').textContent = msg.room.teamA.name;
      $('pitchOwnerNameA').textContent = msg.room.teamA.name;
      $('arenaNameB').textContent = msg.room.teamB.name;
      $('pitchOwnerNameB').textContent = msg.room.teamB.name;
      $('localControlsA').classList.add('hidden');
      $('localControlsB').classList.add('hidden');
      $('liveBidControls').classList.remove('hidden');
      renderSidebarRounds(0);
      renderTacticalPitch('pitchSquadA', []);
      renderTacticalPitch('pitchSquadB', []);
      break;

    case 'PLAYER_JOINED':
      if (roomState) {
        roomState.teamA = msg.teamA;
        roomState.teamB = msg.teamB;
        $('arenaNameA').textContent = msg.teamA.name;
        $('pitchOwnerNameA').textContent = msg.teamA.name;
        $('arenaNameB').textContent = msg.teamB.name;
        $('pitchOwnerNameB').textContent = msg.teamB.name;
      }
      break;

    case 'ROUND_STARTED':
      if (msg.matchFormat === '5' || msg.totalRounds === 5) {
        activePositions = FUTSAL_POSITIONS;
      } else {
        activePositions = FORMATION_POSITIONS;
      }
      playSound(amount >= 30 ? 'high_bid' : 'bid');
      renderRoundStart(msg);
      applyTurnUI(msg.activeTurn, msg.turnRemaining);
      break;

    case 'TIMER_TICK':
      applyTurnUI(msg.activeTurn, msg.turnRemaining);
      break;

    case 'BID_UPDATE':
      playSound('bid');
      renderBidUpdate(msg);
      applyTurnUI(msg.activeTurn, msg.turnRemaining);
      break;

    case 'ROUND_RESULT':
      playSound('hammer');
      renderRoundResult(msg);
      break;

    case 'FINAL_LINEUP':
      if (roomState) {
        roomState.teamA = msg.teamA;
        roomState.teamB = msg.teamB;
      }
      updateTacticalSummary(msg.teamA, msg.teamB);
      document.body.classList.add('auction-complete');
      $('auctionCompleteStage')?.classList.remove('hidden');
      if ($('finalCoachTeamA')) $('finalCoachTeamA').textContent = msg.teamA.name;
      if ($('finalCoachTeamB')) $('finalCoachTeamB').textContent = msg.teamB.name;
      if ($('finalCoachNameA')) $('finalCoachNameA').textContent = msg.teamA.coach?.name || 'المدرب الأول';
      if ($('finalCoachNameB')) $('finalCoachNameB').textContent = msg.teamB.coach?.name || 'المدرب الثاني';
      if ($('finalCoachMetaA')) $('finalCoachMetaA').textContent = `${msg.teamA.coach?.rating || 90} OVR · الرصيد ${msg.teamA.balance}M`;
      if ($('finalCoachMetaB')) $('finalCoachMetaB').textContent = `${msg.teamB.coach?.rating || 90} OVR · الرصيد ${msg.teamB.balance}M`;
      break;

    case 'MATCH_RESULT':
      showMatchModal(msg.result);
      break;

    case 'REMATCH_REQUESTED':
      playSound('bid');
      if (msg.requesterRole !== myRole) {
        $('rematchPromptText').textContent = `👑 المدرب [${esc(msg.requesterName)}] يطلب خوض مزاد وجولة جديدة معك! هل توافق؟`;
        $('rematchConsentDialog').classList.remove('hidden');
      } else {
        if ($('rematchStatusHint')) {
          $('rematchStatusHint').style.display = 'block';
          $('rematchStatusHint').textContent = '⏳ تم إرسال الطلب، في انتظار موافقة المنافس...';
        }
      }
      break;

    case 'REMATCH_STARTED':
      $('matchModal').classList.add('hidden');
      $('rematchConsentDialog').classList.add('hidden');
      if ($('rematchStatusHint')) $('rematchStatusHint').style.display = 'none';
      renderTacticalPitch('pitchSquadA', []);
      renderTacticalPitch('pitchSquadB', []);
      playSound('bid');
      alert('🔥 بدأت الجولة الجديدة بنجاح بموافقة الطرفين!');
      break;

    case 'REMATCH_DECLINED':
      $('rematchConsentDialog').classList.add('hidden');
      if ($('rematchStatusHint')) {
        $('rematchStatusHint').style.display = 'block';
        $('rematchStatusHint').textContent = `❌ اعتذر المنافس [${esc(msg.declinerName)}] عن لعب جولة جديدة.`;
      }
      alert(`❌ اعتذر المنافس [${esc(msg.declinerName)}] عن قبول الجولة الجديدة.`);
      break;
  }
}

// ==================== Render Functions ====================
function renderRoundStart(data) {
  const p = data.player;
  if (!p) return;

  $('arenaPlayerName').textContent = p.name;
  $('arenaPlayerPos').textContent = p.position;
  $('arenaPlayerRating').textContent = p.rating;
  $('arenaPlayerClub').textContent = p.club;
  $('arenaPlayerFlag').textContent = p.flag;
  $('arenaPlayerEra').textContent = p.era;
  $('arenaPlayerImage').src = p.image || '';
  $('arenaPlayerImage').onerror = function() {
    this.src = `https://images.weserv.nl/?url=https://avatar.iran.liara.run/public/boy?username=${encodeURIComponent(p.name)}`;
  };

  const stats = p.stats || { pac: 85, sho: 85, pas: 85, dri: 85, def: 85, phy: 85 };
  $('statPac').textContent = stats.pac;
  $('statSho').textContent = stats.sho;
  $('statPas').textContent = stats.pas;
  $('statDri').textContent = stats.dri;
  $('statDef').textContent = stats.def;
  $('statPhy').textContent = stats.phy;

  $('initialPriceVal').textContent = '5';
  $('currentHighestBid').textContent = data.highestBid || 5;
  $('currentHighestBidder').textContent = 'لم يزايد أحد';

  $('arenaRoundTitle').textContent = `الجولة ${data.roundIndex} من ${data.totalRounds} (${data.position})`;

  $('arenaBalanceA').textContent = data.teamA.balance;
  $('arenaBalanceB').textContent = data.teamB.balance;

  renderTacticalPitch('pitchSquadA', data.teamA.squad);
  renderTacticalPitch('pitchSquadB', data.teamB.squad);
  renderSidebarRounds(data.roundIndex - 1);
  updateChemistryUI();
  checkLiveAuctionSynergy(p);

  $('roundResultBanner').classList.add('hidden');
}

function renderBidUpdate(data) {
  $('currentHighestBid').textContent = data.highestBid;
  $('currentHighestBidder').textContent = data.bidderName || `فريق ${data.highestBidder}`;
}

function renderRoundResult(data) {
  const r = data.result;
  const banner = $('roundResultBanner');
  banner.classList.remove('hidden');

  let reasonArabic = '';
  if (r.reason === 'timeout') reasonArabic = '⏱️ انتهاء وقت المزايدة للطرف الآخر';
  else if (r.reason === 'surrender') reasonArabic = '🏳️ استسلام وانسحاب المنافس من الصفقة';
  else if (r.reason === 'steal') reasonArabic = '🥷 استخدام بطاقة الخطف التكتيكية!';

  $('roundResultTitle').textContent = `🎉 حسم الصفقة لـ ${r.winnerName} (${r.price}M)`;
  $('roundResultDetails').innerHTML = `
    <div style="margin-top:6px; font-size:13px; color:#fff;">
      ⭐ <strong>${esc(r.auctionPlayer.name)}</strong> انضم لـ <strong>${esc(r.winnerName)}</strong> مقابل <strong>${r.price}M</strong>
      ${r.loserPlayer ? `<br/>🎁 <strong>${esc(r.loserName)}</strong> حصل على البديل: <strong>${esc(r.loserPlayer.name)} (${r.loserPlayer.rating})</strong> مجاناً` : ''}
      <div style="font-size:11px; color:var(--gold-fut); margin-top:4px;">${reasonArabic}</div>
    </div>
  `;

  renderTacticalPitch('pitchSquadA', data.teamA.squad);
  renderTacticalPitch('pitchSquadB', data.teamB.squad);
  updateChemistryUI();

  // Reset round effects
  activeRoundEffects = { freezeA: false, freezeB: false, discountA: false, discountB: false };
  $('panelTeamB').classList.remove('frozen-overlay');
  $('panelTeamA').classList.remove('frozen-overlay');

  if (currentMode === 'LOCAL' || currentMode === 'SOLO' || currentMode === 'TOURNAMENT') {
    if (localNextRoundTimeout) clearTimeout(localNextRoundTimeout);
    localNextRoundTimeout = setTimeout(() => {
      localNextRoundTimeout = null;
      const posList = localGameState.positions || activePositions;
      if (localGameState.roundIndex + 1 < posList.length) {
        nextLocalRound();
      } else {
        finishLocalAuction();
      }
    }, 3200);
  }
}

// ==================== Turn HUD & Pass-and-Play Controller ====================
function applyTurnUI(activeTurn, turnRemaining) {
  const timerVal = $('arenaTimerVal');
  const timerLabel = $('arenaTimerLabel');
  const pill = $('arenaTimerPill');

  if (timerVal) timerVal.textContent = turnRemaining < 10 ? `0${turnRemaining}` : turnRemaining;

  const teamA = currentMode === 'ONLINE' ? roomState?.teamA : localGameState?.teamA;
  const teamB = currentMode === 'ONLINE' ? roomState?.teamB : localGameState?.teamB;

  const nameA = teamA?.name || 'محمد';
  const nameB = teamB?.name || 'أحمد';
  const activeName = activeTurn === 'A' ? nameA : nameB;

  if (pill) {
    pill.classList.remove('pulse-danger', 'turn-a-active', 'turn-b-active');
    if (activeTurn === 'A') pill.classList.add('turn-a-active');
    else pill.classList.add('turn-b-active');
    if (turnRemaining <= 3) { pill.classList.add('pulse-danger'); if (turnRemaining > 0) playSound('tick'); }
  }

  // تحديث لوحات المزايدة الجانبية
  const padA = $('localControlsA');
  const padB = $('localControlsB');
  const badgeA = $('turnBadgeA');
  const badgeB = $('turnBadgeB');

  if (padA && padB) {
    if (activeTurn === 'A') {
      padA.classList.remove('locked-turn');
      padA.classList.add('active-turn');
      padB.classList.add('locked-turn');
      padB.classList.remove('active-turn');
      if (badgeA) { badgeA.className = 'turn-indicator-badge my-turn'; badgeA.textContent = `🟢 دورك الآن للمزايدة! (${turnRemaining}s)`; }
      if (badgeB) { badgeB.className = 'turn-indicator-badge wait-turn'; badgeB.textContent = `⏳ دور ${nameA}...`; }
    } else {
      padB.classList.remove('locked-turn');
      padB.classList.add('active-turn');
      padA.classList.add('locked-turn');
      padA.classList.remove('active-turn');
      if (badgeB) { badgeB.className = 'turn-indicator-badge my-turn'; badgeB.textContent = `🔵 دورك الآن للمزايدة! (${turnRemaining}s)`; }
      if (badgeA) { badgeA.className = 'turn-indicator-badge wait-turn'; badgeA.textContent = `⏳ دور ${nameB}...`; }
    }
  }

  const surrenderBtn = $('btnSurrenderPass');
  const customInput = $('customBidInput');
  if (surrenderBtn) surrenderBtn.textContent = `🏳️ استسلام / انسحاب (${activeName})`;
  if (customInput) customInput.placeholder = `مبلغ مخصص لـ ${activeName}...`;

  if (currentMode === 'ONLINE') {
    const isMyTurn = myRole === activeTurn;
    const bidBtn = $('btnPlaceBid');
    const incBtns = document.querySelectorAll('.btn-quick-inc');

    if (bidBtn) bidBtn.disabled = !isMyTurn;
    if (surrenderBtn) surrenderBtn.disabled = !isMyTurn;
    incBtns.forEach(b => b.disabled = !isMyTurn);

    if (isMyTurn) {
      $('liveBidControls').classList.remove('locked-turn');
      if (timerLabel) timerLabel.textContent = `🟢 دورك أنت للمزايدة:`;
    } else {
      $('liveBidControls').classList.add('locked-turn');
      if (timerLabel) timerLabel.textContent = `⏳ دور المنافس (${activeName}):`;
    }
  } else if (currentMode === 'SOLO' || (currentMode === 'TOURNAMENT' && localGameState?.isAiOpponent)) {
    const isHumanTurn = activeTurn === 'A';
    const bidBtn = $('btnPlaceBid');
    const incBtns = document.querySelectorAll('.btn-quick-inc');

    if (bidBtn) bidBtn.disabled = !isHumanTurn;
    if (surrenderBtn) surrenderBtn.disabled = !isHumanTurn;
    incBtns.forEach(b => b.disabled = !isHumanTurn);

    if (isHumanTurn) {
      if (aiTurnTimeout) {
        clearTimeout(aiTurnTimeout);
        aiTurnTimeout = null;
      }
      $('liveBidControls').classList.remove('locked-turn');
      if (timerLabel) timerLabel.textContent = `🟢 دورك أنت للمزايدة:`;
    } else {
      $('liveBidControls').classList.add('locked-turn');
      if (timerLabel) timerLabel.textContent = `🤖 ${nameB} يفكر في قراره...`;
      runAiBotTurn();
    }
  }
}

// ==================== AI Bot Brain (Smart Personalities) ====================
let aiTurnTimeout = null;

function runAiBotTurn() {
  if (!localGameState || localGameState.activeTurn !== 'B' || localGameState.auctionComplete || localGameState.roundResolving) return;
  // لا نعيد جدولة القرار مع كل نبضة للمؤقت؛ وإلا لن تنتهي مهلة التفكير أبداً.
  if (aiTurnTimeout) return;

  const delay = 1200 + Math.floor(Math.random() * 800);
  aiTurnTimeout = setTimeout(() => {
    aiTurnTimeout = null;
    if (!localGameState || localGameState.activeTurn !== 'B' || localGameState.auctionComplete || localGameState.roundResolving) return;

    if (activeRoundEffects.freezeB) {
      console.log('AI is frozen!');
      return;
    }

    const persona = localGameState.aiPersona || 'shark';
    const player = localGameState.currentAuctionPlayer;
    const botTeam = localGameState.teamB;
    const userTeam = localGameState.teamA;
    const currentBid = localGameState.highestBid;
    const posList = localGameState.positions || activePositions;
    const remainingRounds = posList.length - localGameState.roundIndex;
    const fairBudgetPerRound = botTeam.balance / Math.max(remainingRounds, 1);

    let maxDesireBid = fairBudgetPerRound;
    const rating = player ? player.rating : 88;

    if (persona === 'shark') {
      if (localGameState.highestBidder === 'A') {
        maxDesireBid = rating >= 90 ? Math.min(botTeam.balance - 10, currentBid + 15) : fairBudgetPerRound * 1.3;
      } else {
        maxDesireBid = fairBudgetPerRound * 1.1;
      }
    } else if (persona === 'tactician') {
      const playerClub = (player.club || '').split('/')[0].trim();
      const hasLink = botTeam.squad.some(p => (p.club || '').includes(playerClub) || p.flag === player.flag);
      maxDesireBid = hasLink ? fairBudgetPerRound * 1.5 : fairBudgetPerRound * 1.1;
    } else if (persona === 'gambler') {
      if (['ST', 'LW', 'RW', 'CAM'].includes(player.position) && rating >= 89) {
        maxDesireBid = Math.min(botTeam.balance - 10, 60);
      } else {
        maxDesireBid = 10;
      }
    } else if (persona === 'wall') {
      if (['GK', 'CB', 'CDM'].includes(player.position)) {
        maxDesireBid = fairBudgetPerRound * 1.6;
      } else {
        maxDesireBid = 12;
      }
    }

    const nextBid = currentBid + 5;
    if (nextBid <= maxDesireBid && nextBid <= botTeam.balance) {
      handleLocalTeamBid('B', nextBid);
    } else {
      handleLocalSurrender('A', 'surrender');
    }
  }, delay);
}

// ==================== Local Pass & Play Mode (Complete Engine) ====================
let localGameState = null;
let localTimerInterval = null;
let localNextRoundTimeout = null;

function startLocalRound() {
  if (localTimerInterval) clearInterval(localTimerInterval);
  if (!localGameState || localGameState.auctionComplete) return;

  localGameState.roundResolving = false;
  if (localGameState.roundIndex === 0) {
    if (localNextRoundTimeout) {
      clearTimeout(localNextRoundTimeout);
      localNextRoundTimeout = null;
    }
    document.body.classList.remove('auction-complete');
    $('auctionCompleteStage')?.classList.add('hidden');
  }

  const posList = localGameState.positions || activePositions;

  if (localGameState.roundIndex >= posList.length) {
    finishLocalAuction();
    return;
  }

  const pos = posList[localGameState.roundIndex];
  const category = localGameState.category || 'all';
  const pool = playersData.players && playersData.players.length ? playersData.players : [];

  let catPool = pool.filter(p => !localGameState.usedNames.has(p.name));
  if (category !== 'all') {
    const filtered = catPool.filter(p => p.categories && p.categories.includes(category));
    if (filtered.length > 0) catPool = filtered;
  }

  const available = catPool.filter(p => p.position === pos);
  const player = available.length ? available[Math.floor(Math.random() * available.length)] : (catPool.find(p => p.position === pos) || pool.find(p => p.position === pos) || pool[0]);

  localGameState.currentAuctionPlayer = player;
  if (player) localGameState.usedNames.add(player.name);
  localGameState.highestBid = 5;
  localGameState.highestBidder = null;
  localGameState.activeTurn = localGameState.roundIndex % 2 === 0 ? 'A' : 'B';
  localGameState.turnRemaining = 10;

  renderRoundStart({
    roundIndex: localGameState.roundIndex + 1,
    totalRounds: posList.length,
    position: pos,
    player,
    highestBid: 5,
    activeTurn: localGameState.activeTurn,
    turnRemaining: localGameState.turnRemaining,
    teamA: localGameState.teamA,
    teamB: localGameState.teamB
  });

  applyTurnUI(localGameState.activeTurn, localGameState.turnRemaining);

  localTimerInterval = setInterval(() => {
    if (!localGameState) return;
    localGameState.turnRemaining--;
    applyTurnUI(localGameState.activeTurn, localGameState.turnRemaining);

    if (localGameState.turnRemaining <= 0) {
      clearInterval(localTimerInterval);
      const winnerKey = localGameState.activeTurn === 'A' ? 'B' : 'A';
      handleLocalSurrender(winnerKey, 'timeout');
    }
  }, 1000);
}

function handleLocalTeamBid(teamKey, amount) {
  if (!localGameState || localGameState.auctionComplete || localGameState.roundResolving) return;
  if (teamKey !== localGameState.activeTurn) {
    alert('⏳ ليس دورك الآن! انتظر حتى يزايد أو ينسحب المنافس.');
    return;
  }

  const team = teamKey === 'A' ? localGameState.teamA : localGameState.teamB;

  if (amount <= localGameState.highestBid) {
    alert(`⚠️ المزايدة يجب أن تكون أكبر من السعر الحالي (${localGameState.highestBid}M)!`);
    return;
  }
  if (amount > team.balance) {
    alert(`⚠️ عذراً! رصيد ${team.name} المتبقي لا يكفي (${team.balance}M) لتقديم عرض بقيمة (${amount}M)!`);
    return;
  }

  localGameState.highestBid = amount;
  localGameState.highestBidder = teamKey;

  localGameState.activeTurn = teamKey === 'A' ? 'B' : 'A';
  localGameState.turnRemaining = 10;

  playSound('bid');
  renderBidUpdate({
    highestBid: amount,
    highestBidder: teamKey,
    bidderName: team.name,
    activeTurn: localGameState.activeTurn,
    turnRemaining: 10
  });

  applyTurnUI(localGameState.activeTurn, localGameState.turnRemaining);
}

function handleLocalSurrender(winnerKey, reason = 'surrender') {
  if (!localGameState || localGameState.auctionComplete || localGameState.roundResolving) return;
  localGameState.roundResolving = true;
  if (localTimerInterval) clearInterval(localTimerInterval);
  localTimerInterval = null;
  if (aiTurnTimeout) {
    clearTimeout(aiTurnTimeout);
    aiTurnTimeout = null;
  }

  const winner = winnerKey === 'A' ? localGameState.teamA : localGameState.teamB;
  const loser = winnerKey === 'A' ? localGameState.teamB : localGameState.teamA;

  let price = localGameState.highestBid;
  if (winnerKey === 'A' && activeRoundEffects.discountA) {
    price = Math.max(1, Math.round(price * 0.5));
  }
  if (price > winner.balance) price = winner.balance;

  winner.balance -= price;
  winner.squad.push({ ...localGameState.currentAuctionPlayer, price });

  const posList = localGameState.positions || activePositions;
  const pos = posList[localGameState.roundIndex];
  const category = localGameState.category || 'all';
  const pool = playersData.players || [];

  let catPool = pool.filter(p => p.name !== localGameState.currentAuctionPlayer.name && !localGameState.usedNames.has(p.name));
  if (category !== 'all') {
    const filtered = catPool.filter(p => p.categories && p.categories.includes(category));
    if (filtered.length > 0) catPool = filtered;
  }

  const alt = catPool.find(p => p.position === pos) || pool.find(p => p.position === pos && p.name !== localGameState.currentAuctionPlayer.name) || null;
  if (alt) {
    localGameState.usedNames.add(alt.name);
    loser.squad.push({ ...alt, price: 0 });
  }

  playSound('hammer');
  renderRoundResult({
    result: {
      round: localGameState.roundIndex + 1,
      position: pos,
      auctionPlayer: localGameState.currentAuctionPlayer,
      winnerName: winner.name,
      winnerKey,
      price,
      loserName: loser.name,
      loserPlayer: alt,
      reason
    },
    teamA: localGameState.teamA,
    teamB: localGameState.teamB
  });
}

function nextLocalRound() {
  if (!localGameState || localGameState.auctionComplete) return;
  localGameState.roundIndex++;
  startLocalRound();
}

function finishLocalAuction() {
  if (!localGameState || localGameState.auctionComplete) return;
  localGameState.auctionComplete = true;
  localGameState.roundResolving = true;
  if (localTimerInterval) clearInterval(localTimerInterval);
  localTimerInterval = null;
  if (localNextRoundTimeout) {
    clearTimeout(localNextRoundTimeout);
    localNextRoundTimeout = null;
  }
  if (aiTurnTimeout) {
    clearTimeout(aiTurnTimeout);
    aiTurnTimeout = null;
  }

  updateTacticalSummary(localGameState.teamA, localGameState.teamB);
  const teamA = localGameState.teamA;
  const teamB = localGameState.teamB;
  const completeStage = $('auctionCompleteStage');

  document.body.classList.add('auction-complete');
  completeStage?.classList.remove('hidden');
  if ($('finalCoachTeamA')) $('finalCoachTeamA').textContent = teamA.name;
  if ($('finalCoachTeamB')) $('finalCoachTeamB').textContent = teamB.name;
  if ($('finalCoachNameA')) $('finalCoachNameA').textContent = teamA.coach?.name || 'المدرب الأول';
  if ($('finalCoachNameB')) $('finalCoachNameB').textContent = teamB.coach?.name || 'المدرب الثاني';
  if ($('finalCoachMetaA')) $('finalCoachMetaA').textContent = `${teamA.coach?.rating || 90} OVR · الرصيد ${teamA.balance}M`;
  if ($('finalCoachMetaB')) $('finalCoachMetaB').textContent = `${teamB.coach?.rating || 90} OVR · الرصيد ${teamB.balance}M`;
  if ($('autoSimulationStatus')) $('autoSimulationStatus').textContent = 'جارٍ تحليل التشكيلات ومحاكاة المباراة...';

  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => executeMatchSimulation(), 1400);
}

function assignTacticalCoach(balance, startBudget = 300, excludeCoachName = null) {
  const ratio = balance / Math.max(startBudget, 1);
  const defaultCoaches = [
    { name: 'Pep Guardiola', rating: 98, style: 'تيكي تاكا واستحواذ هجومي كاسح', era: 'Manchester City / Barcelona', flag: '🇪🇸' },
    { name: 'Sir Alex Ferguson', rating: 99, style: 'هيمنة تكتيكية وعقلية انتصارية تاريخية', era: 'Manchester United', flag: '🏴󠁧󠁢󠁳󠁣󠁴󠁿' },
    { name: 'Carlo Ancelotti', rating: 97, style: 'مرونة تكتيكية وهدوء الأبطال في المواعيد الكبرى', era: 'Real Madrid / AC Milan', flag: '🇮🇹' },
    { name: 'Jürgen Klopp', rating: 96, style: 'الضغط العالي الشامل (Gegenpressing)', era: 'Liverpool / Dortmund', flag: '🇩🇪' },
    { name: 'Zinedine Zidane', rating: 96, style: 'ثلاثية دوري أبطال أوروبا التاريخية ومرونة تكتيكية', era: 'Real Madrid', flag: '🇫🇷' },
    { name: 'José Mourinho', rating: 96, style: 'تنظيم دفاعي حديدي ومرتدات قاتلة', era: 'Inter Milan / Chelsea / Real Madrid', flag: '🇵🇹' },
    { name: 'Diego Simeone', rating: 93, style: 'روح قتالية ودفاع صلب كالصخر', era: 'Atlético Madrid', flag: '🇦🇷' },
    { name: 'Hansi Flick', rating: 93, style: 'سداسية تاريخية وهجوم كاسح سريع', era: 'Bayern Munich / Barcelona', flag: '🇩🇪' },
    { name: 'Xabi Alonso', rating: 92, style: 'بناء لعب عبقري وموسم تاريخي بدون هزيمة', era: 'Bayer Leverkusen', flag: '🇪🇸' },
    { name: 'Antonio Conte', rating: 91, style: 'نظام 3-5-2 الصارم والشغف الحماسي', era: 'Juventus / Chelsea / Inter', flag: '🇮🇹' },
    { name: 'Unai Emery', rating: 89, style: 'ملك الدوري الأوروبي والتنظيم التكتيكي', era: 'Sevilla / Aston Villa', flag: '🇪🇸' },
    { name: 'Luciano Spalletti', rating: 89, style: 'كرة قدم هجومية إيطالية ممتعة وسكوديتو نابولي', era: 'Napoli / Italy', flag: '🇮🇹' }
  ];

  let rawList = (playersData.coaches && playersData.coaches.length) ? playersData.coaches : defaultCoaches;
  if (excludeCoachName) {
    const filtered = rawList.filter(c => c.name !== excludeCoachName);
    if (filtered.length > 0) rawList = filtered;
  }

  let pool = [];
  if (ratio >= 0.50) {
    pool = rawList.slice(0, 3);
  } else if (ratio >= 0.35) {
    pool = rawList.slice(2, 6);
  } else if (ratio >= 0.20) {
    pool = rawList.slice(5, 9);
  } else {
    pool = rawList.slice(8);
  }

  if (!pool.length) pool = rawList;
  return pool[Math.floor(Math.random() * pool.length)] || rawList[0];
}

function updateCoachDisplays() {
  const teamA = currentMode === 'ONLINE' ? (roomState?.teamA || { name: 'محمد', balance: 300 }) : (localGameState?.teamA || { name: 'محمد', balance: 300 });
  const teamB = currentMode === 'ONLINE' ? (roomState?.teamB || { name: 'أحمد', balance: 300 }) : (localGameState?.teamB || { name: 'أحمد', balance: 300 });
  const startBudget = currentMode === 'ONLINE' ? (roomState?.startBudget || 300) : (localGameState?.startBudget || 300);

  const coachA = teamA.coach || assignTacticalCoach(teamA.balance, startBudget);
  const coachB = (teamB.coach && teamB.coach.name !== coachA.name) ? teamB.coach : assignTacticalCoach(teamB.balance, startBudget, coachA.name);

  teamA.coach = coachA;
  teamB.coach = coachB;

  if ($('coachNameA')) $('coachNameA').textContent = coachA.name;
  if ($('coachStyleA')) $('coachStyleA').textContent = coachA.style;
  if ($('coachRatingBadgeA')) $('coachRatingBadgeA').textContent = `⚡ ${coachA.rating}`;
  if ($('coachStarsA')) $('coachStarsA').textContent = coachA.rating >= 96 ? '★★★★★' : coachA.rating >= 91 ? '★★★★☆' : '★★★☆☆';

  if ($('coachNameB')) $('coachNameB').textContent = coachB.name;
  if ($('coachStyleB')) $('coachStyleB').textContent = coachB.style;
  if ($('coachRatingBadgeB')) $('coachRatingBadgeB').textContent = `⚡ ${coachB.rating}`;
  if ($('coachStarsB')) $('coachStarsB').textContent = coachB.rating >= 96 ? '★★★★★' : coachB.rating >= 91 ? '★★★★☆' : '★★★☆☆';
}

function updateTacticalSummary(teamA, teamB) {
  const setSummaryText = (id, value) => {
    const element = $(id);
    if (element) element.textContent = value;
  };

  setSummaryText('simStatsTeamA', teamA.name);
  setSummaryText('simStatsTeamB', teamB.name);

  const rateA = Math.round(teamA.squad.reduce((s, p) => s + (p.rating || 88), 0) / (teamA.squad.length || 1));
  const rateB = Math.round(teamB.squad.reduce((s, p) => s + (p.rating || 88), 0) / (teamB.squad.length || 1));

  setSummaryText('expRateA', rateA);
  setSummaryText('expRateB', rateB);

  setSummaryText('expGoalsA', ((rateA - 70) * 0.08 + Math.random() * 0.6).toFixed(1));
  setSummaryText('expGoalsB', ((rateB - 70) * 0.08 + Math.random() * 0.6).toFixed(1));

  setSummaryText('expPassesA', ((rateA - 70) * 0.05 + 0.8).toFixed(1));
  setSummaryText('expPassesB', ((rateB - 70) * 0.05 + 0.8).toFixed(1));

  updateCoachDisplays();
}

// ==================== Match Simulation ====================
async function simulateMatch() {
  if (currentMode !== 'ONLINE') {
    openPressConference(() => executeMatchSimulation());
  } else {
    executeMatchSimulation();
  }
}

async function executeMatchSimulation() {
  let payloadA = null;
  let payloadB = null;

  if (currentMode === 'ONLINE') {
    if (myRole !== 'A') return alert('المضيف فقط هو من يمكنه بدء محاكاة المباراة!');
    sendWsMessage({ type: 'SIMULATE_MATCH' });
    return;
  } else if (localGameState) {
    payloadA = localGameState.teamA;
    payloadB = localGameState.teamB;
  }

  $('btnStartSimulation').disabled = true;
  $('btnStartSimulation').textContent = '⏳ جاري تحليل التشكيلات ومحاكاة القمة...';

  try {
    const res = await fetch('/api/simulate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ teamA: payloadA, teamB: payloadB })
    });

    const data = await res.json();
    if (!res.ok || data.error) throw new Error(data.error || 'تعذر محاكاة المباراة');
    const result = data.result || data;
    if (result && Number.isFinite(Number(result.scoreA)) && Number.isFinite(Number(result.scoreB))) {
      showMatchModal(result);
      if (currentMode === 'TOURNAMENT' && tournamentState) {
        handleTournamentMatchFinished(result);
      }
    } else {
      throw new Error('استجابة المحاكاة غير صالحة');
    }
  } catch (e) {
    console.error('Match simulation failed:', e);
    if ($('autoSimulationStatus')) $('autoSimulationStatus').textContent = 'تعذرت المحاكاة. اضغط زر المحاولة مرة أخرى.';
    document.querySelector('.simulation-launcher-deck')?.classList.add('retry-visible');
    alert(`حدث خطأ أثناء محاكاة المباراة: ${e.message || 'خطأ غير معروف'}`);
  } finally {
    $('btnStartSimulation').disabled = false;
    $('btnStartSimulation').textContent = '⚽ محاكاة المباراة الآن';
  }
}

function showMatchModal(result) {
  const modal = $('matchModal');
  playSound('whistle');
  if ((result.scoreA || 0) + (result.scoreB || 0) > 0) playSound('goal');
  modal.classList.remove('hidden');

  const sA = result.scoreA || 0;
  const sB = result.scoreB || 0;

  const matchTeamA = result.teamAName || localGameState?.teamA?.name || roomState?.teamA?.name || 'محمد';
  const matchTeamB = result.teamBName || localGameState?.teamB?.name || roomState?.teamB?.name || 'أحمد';
  const motmName = typeof result.motm === 'string' ? result.motm : result.motm?.name;
  const motmRating = typeof result.motm === 'object' ? result.motm?.rating : null;

  $('modalTeamNameA').textContent = matchTeamA;
  $('modalCoachNameA').textContent = result.coachA?.name || localGameState?.teamA?.coach?.name || roomState?.teamA?.coach?.name || 'المدرب الأول';
  $('modalTeamNameB').textContent = matchTeamB;
  $('modalCoachNameB').textContent = result.coachB?.name || localGameState?.teamB?.coach?.name || roomState?.teamB?.coach?.name || 'المدرب الثاني';

  $('modalScoreTeamAName').textContent = matchTeamA;
  $('modalScoreTeamBName').textContent = matchTeamB;
  $('modalScoreA').textContent = sA;
  $('modalScoreB').textContent = sB;

  if (sA > sB) {
    $('modalWinnerTitle').textContent = `🏆 فوز ${matchTeamA} (${sA} - ${sB})`;
    $('modalWinnerBanner').style.borderColor = 'var(--team-green)';
  } else if (sB > sA) {
    $('modalWinnerTitle').textContent = `🏆 فوز ${matchTeamB} (${sB} - ${sA})`;
    $('modalWinnerBanner').style.borderColor = 'var(--team-blue)';
  } else {
    $('modalWinnerTitle').textContent = `🤝 تعادل ملحمي (${sA} - ${sB}) وركلات ترجيح!`;
    $('modalWinnerBanner').style.borderColor = 'var(--gold-fut)';
  }

  $('motmName').textContent = motmName ? `${motmName}${motmRating ? ` (${motmRating})` : ''}` : 'نجم المباراة';

  const events = result.events || [];
  $('matchEventsList').innerHTML = events.map(e => `
    <div class="goal-feed-item">
      <span class="min">${e.minute}'</span>
      <span style="font-weight:bold; color:${e.team === 'A' || e.team === matchTeamA ? 'var(--team-green)' : 'var(--team-blue)'};">${esc(e.scorer)} ⚽</span>
      ${e.assist ? `<span style="color:var(--text-muted); font-size:11px;">(صناعة: ${esc(e.assist)})</span>` : ''}
    </div>
  `).join('');

  $('aiSummaryText').textContent = result.summary || `مباراة قمة أسطورية انتهت بنتيجة ${sA} - ${sB} وتفوق تكتيكي بفضل تألق النجوم وحنكة المدرب.`;

  const teamA = currentMode === 'ONLINE' ? roomState?.teamA : localGameState?.teamA;
  const teamB = currentMode === 'ONLINE' ? roomState?.teamB : localGameState?.teamB;
  renderMatchAnalytics(teamA, teamB, sA, sB);

  // يبدأ التقرير مختصراً؛ المستخدم يفتح القسم الذي يريده فقط.
  $('tabMatchEvents')?.classList.remove('active');
  $('tabMatchAnalytics')?.classList.remove('active');
  $('matchEventsContent')?.classList.add('hidden');
  $('matchAnalyticsContent')?.classList.add('hidden');

  const shootoutBtn = $('btnLaunchShootout');
  if (shootoutBtn) {
    if (sA === sB) {
      shootoutBtn.classList.remove('hidden');
      shootoutBtn.onclick = () => {
        $('matchModal').classList.add('hidden');
        startPenaltyShootout(teamA, teamB, () => {
          $('penaltyModal').classList.add('hidden');
          $('matchModal').classList.remove('hidden');
        });
      };
    } else {
      shootoutBtn.classList.add('hidden');
    }
  }
}

// ==================== Tournament Engine (3 to 8 Players) ====================
function initTournament(title, count, humanName, format, category, budget) {
  const botNames = [
    { name: 'القرش المالي 🦈', persona: 'shark' },
    { name: 'البروفيسور 🧠', persona: 'tactician' },
    { name: 'المقامر المجنون 🎲', persona: 'gambler' },
    { name: 'الجدار الإيطالي 🛡️', persona: 'wall' },
    { name: 'أساطير الفراعنة 🇪🇬', persona: 'tactician' },
    { name: 'نجوم السامبا 🇧🇷', persona: 'gambler' },
    { name: 'كتالونيا دريمز 🇪🇸', persona: 'tactician' }
  ];

  const participants = [{ name: humanName || 'محمد', isHuman: true }];
  for (let i = 1; i < count; i++) {
    const bot = botNames[(i - 1) % botNames.length];
    participants.push({ name: bot.name, isHuman: false, persona: bot.persona });
  }

  let rounds = [];
  if (count === 8) {
    rounds = [
      { name: 'ربع النهائي (Round of 8)', matches: [
        { id: 1, teamA: participants[0], teamB: participants[1], winner: null, scoreA: null, scoreB: null },
        { id: 2, teamA: participants[2], teamB: participants[3], winner: null, scoreA: null, scoreB: null },
        { id: 3, teamA: participants[4], teamB: participants[5], winner: null, scoreA: null, scoreB: null },
        { id: 4, teamA: participants[6], teamB: participants[7], winner: null, scoreA: null, scoreB: null }
      ]},
      { name: 'نصف النهائي (Semi-Finals)', matches: [
        { id: 5, teamA: null, teamB: null, winner: null, scoreA: null, scoreB: null },
        { id: 6, teamA: null, teamB: null, winner: null, scoreA: null, scoreB: null }
      ]},
      { name: 'النهائي الكبير (Grand Final)', matches: [
        { id: 7, teamA: null, teamB: null, winner: null, scoreA: null, scoreB: null }
      ]}
    ];
  } else if (count === 4) {
    rounds = [
      { name: 'نصف النهائي (Semi-Finals)', matches: [
        { id: 1, teamA: participants[0], teamB: participants[1], winner: null, scoreA: null, scoreB: null },
        { id: 2, teamA: participants[2], teamB: participants[3], winner: null, scoreA: null, scoreB: null }
      ]},
      { name: 'النهائي الكبير (Grand Final)', matches: [
        { id: 3, teamA: null, teamB: null, winner: null, scoreA: null, scoreB: null }
      ]}
    ];
  } else {
    rounds = [
      { name: 'الدور الأول (Semi-Finals)', matches: [
        { id: 1, teamA: participants[0], teamB: participants[1], winner: null, scoreA: null, scoreB: null },
        { id: 2, teamA: participants[2], teamB: participants[3] || { name: 'المتأهل المباشر ⭐', isHuman: false, persona: 'wall' }, winner: null, scoreA: null, scoreB: null }
      ]},
      { name: 'النهائي الكبير (Grand Final)', matches: [
        { id: 3, teamA: null, teamB: null, winner: null, scoreA: null, scoreB: null }
      ]}
    ];
  }

  tournamentState = {
    title: title || 'بطولة كأس أساطير العالم',
    format: format || '11',
    category: category || 'all',
    budget: budget || 300,
    participants,
    rounds,
    currentRoundIdx: 0,
    currentMatchIdx: 0,
    isFinished: false,
    champion: null
  };

  renderTournamentBracket();
  $('setupModal').classList.add('hidden');
  $('tournamentModal').classList.remove('hidden');
}

function renderTournamentBracket() {
  const container = $('tournamentBracketView');
  if (!container || !tournamentState) return;

  $('tourneyModalTitle').textContent = `🏆 ${tournamentState.title}`;

  container.innerHTML = tournamentState.rounds.map((round, rIdx) => `
    <div class="tourney-bracket-round">
      <div class="tourney-round-title">${round.name}</div>
      ${round.matches.map((m, mIdx) => {
        const isCurrent = (rIdx === tournamentState.currentRoundIdx && mIdx === tournamentState.currentMatchIdx && !m.winner);
        return `
          <div class="tourney-match-card ${isCurrent ? 'current-active' : ''} ${m.winner ? 'completed' : ''}">
            <div class="tourney-team-row ${m.winner && m.winner.name === m.teamA?.name ? 'winner' : ''}">
              <span>${m.teamA ? (m.teamA.isHuman ? '👑 ' : '🤖 ') + esc(m.teamA.name) : 'في الانتظار...'}</span>
              <span class="tourney-team-score">${m.scoreA !== null ? m.scoreA : '-'}</span>
            </div>
            <div class="tourney-team-row ${m.winner && m.winner.name === m.teamB?.name ? 'winner' : ''}">
              <span>${m.teamB ? (m.teamB.isHuman ? '👑 ' : '🤖 ') + esc(m.teamB.name) : 'في الانتظار...'}</span>
              <span class="tourney-team-score">${m.scoreB !== null ? m.scoreB : '-'}</span>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `).join('');

  const currentRound = tournamentState.rounds[tournamentState.currentRoundIdx];
  const currentMatch = currentRound?.matches[tournamentState.currentMatchIdx];

  if (tournamentState.isFinished) {
    $('tourneyNextMatchTitle').textContent = `👑 البطل المتوج: ${esc(tournamentState.champion?.name)}!`;
    $('tourneyNextMatchDesc').textContent = '🎉 تهانينا! اكتملت البطولة بنجاح وتم تتويج حامل اللقب!';
    $('btnPlayTourneyMatch').style.display = 'none';
    $('btnSimulateTourneyMatch').style.display = 'none';
  } else if (currentMatch && currentMatch.teamA && currentMatch.teamB) {
    $('tourneyNextMatchTitle').textContent = `⚽ المباراة القادمة: ${esc(currentMatch.teamA.name)} VS ${esc(currentMatch.teamB.name)} (${currentRound.name})`;
    $('tourneyNextMatchDesc').textContent = currentMatch.teamA.isHuman || currentMatch.teamB.isHuman ? 'مباراة فريقك! يمكنك خوض المزاد واللعب المباشر.' : 'مباراة بين روبوتات الذكاء الاصطناعي.';
    $('btnPlayTourneyMatch').style.display = 'inline-block';
    $('btnSimulateTourneyMatch').style.display = 'inline-block';
  }
}

function handleTournamentMatchFinished(matchResult) {
  if (!tournamentState) return;

  const currentRound = tournamentState.rounds[tournamentState.currentRoundIdx];
  const currentMatch = currentRound.matches[tournamentState.currentMatchIdx];

  currentMatch.scoreA = matchResult.scoreA;
  currentMatch.scoreB = matchResult.scoreB;
  currentMatch.winner = matchResult.scoreA >= matchResult.scoreB ? currentMatch.teamA : currentMatch.teamB;

  advanceTournamentMatch();
}

function advanceTournamentMatch() {
  const currentRound = tournamentState.rounds[tournamentState.currentRoundIdx];
  const currentMatch = currentRound.matches[tournamentState.currentMatchIdx];

  if (tournamentState.currentRoundIdx + 1 < tournamentState.rounds.length) {
    const nextRound = tournamentState.rounds[tournamentState.currentRoundIdx + 1];
    const nextMatchIdx = Math.floor(tournamentState.currentMatchIdx / 2);
    const isTeamA = tournamentState.currentMatchIdx % 2 === 0;

    if (isTeamA) {
      nextRound.matches[nextMatchIdx].teamA = currentMatch.winner;
    } else {
      nextRound.matches[nextMatchIdx].teamB = currentMatch.winner;
    }
  }

  if (tournamentState.currentMatchIdx + 1 < currentRound.matches.length) {
    tournamentState.currentMatchIdx++;
  } else if (tournamentState.currentRoundIdx + 1 < tournamentState.rounds.length) {
    tournamentState.currentRoundIdx++;
    tournamentState.currentMatchIdx = 0;
  } else {
    tournamentState.isFinished = true;
    tournamentState.champion = currentMatch.winner;
  }

  renderTournamentBracket();
}

// ==================== UI Event Listeners ====================
$('btnStartSolo').addEventListener('click', async () => {
  const humanName = $('soloPlayerName').value.trim() || 'محمد';
  const aiPersona = $('soloAiPersona').value || 'shark';
  const budget = Number($('soloBudget').value) || 300;
  const format = $('soloFormat')?.value || '11';
  const category = $('soloCategory')?.value || 'all';

  activePositions = format === '5' ? FUTSAL_POSITIONS : FORMATION_POSITIONS;
  currentMode = 'SOLO';

  const personaTitles = {
    shark: 'القرش المالي 🦈',
    tactician: 'البروفيسور 🧠',
    gambler: 'المقامر المجنون 🎲',
    wall: 'الجدار الإيطالي 🛡️'
  };
  const botName = personaTitles[aiPersona] || 'الذكاء الاصطناعي 🤖';

  $('arenaNameA').textContent = humanName;
  $('pitchOwnerNameA').textContent = humanName;
  $('arenaNameB').textContent = botName;
  $('pitchOwnerNameB').textContent = botName;

  $('localControlsA').classList.add('hidden');
  $('localControlsB').classList.add('hidden');
  $('liveBidControls').classList.remove('hidden');

  if (!playersData.players || !playersData.players.length) {
    try {
      const res = await fetch('/api/players');
      if (res.ok) playersData = await res.json();
    } catch (e) {}
  }

  powerUpsState = {
    A: { freeze: 1, steal: 1, cash: 1, discount: 1 },
    B: { freeze: 1, steal: 1, cash: 1, discount: 1 }
  };
  updatePowerUpsUI();

  localGameState = {
    roundIndex: 0,
    startBudget: budget,
    format,
    category,
    positions: activePositions,
    isAiOpponent: true,
    aiPersona,
    teamA: { name: humanName, balance: budget, squad: [] },
    teamB: { name: botName, balance: budget, squad: [] },
    usedNames: new Set(),
    currentAuctionPlayer: null,
    highestBid: 5,
    highestBidder: null,
    activeTurn: 'A',
    turnRemaining: 10
  };

  $('setupModal').classList.add('hidden');
  renderSidebarRounds(0);
  renderTacticalPitch('pitchSquadA', []);
  renderTacticalPitch('pitchSquadB', []);
  startLocalRound();
});

$('btnStartLocal').addEventListener('click', async () => {
  const nameA = $('localNameA').value.trim() || 'محمد';
  const nameB = $('localNameB').value.trim() || 'أحمد';
  const budget = Number($('localBudget').value) || 300;
  const format = $('localFormat')?.value || '11';
  const category = $('localCategory')?.value || 'all';

  activePositions = format === '5' ? FUTSAL_POSITIONS : FORMATION_POSITIONS;
  currentMode = 'LOCAL';

  $('arenaNameA').textContent = nameA;
  $('pitchOwnerNameA').textContent = nameA;
  $('arenaNameB').textContent = nameB;
  $('pitchOwnerNameB').textContent = nameB;

  $('localControlsA').classList.remove('hidden');
  $('localControlsB').classList.remove('hidden');
  $('liveBidControls').classList.remove('hidden');

  if (!playersData.players || !playersData.players.length) {
    try {
      const res = await fetch('/api/players');
      if (res.ok) playersData = await res.json();
    } catch (e) {}
  }

  powerUpsState = {
    A: { freeze: 1, steal: 1, cash: 1, discount: 1 },
    B: { freeze: 1, steal: 1, cash: 1, discount: 1 }
  };
  updatePowerUpsUI();

  localGameState = {
    roundIndex: 0,
    startBudget: budget,
    format,
    category,
    positions: activePositions,
    isAiOpponent: false,
    teamA: { name: nameA, balance: budget, squad: [] },
    teamB: { name: nameB, balance: budget, squad: [] },
    usedNames: new Set(),
    currentAuctionPlayer: null,
    highestBid: 5,
    highestBidder: null,
    activeTurn: 'A',
    turnRemaining: 10
  };

  $('setupModal').classList.add('hidden');
  renderSidebarRounds(0);
  renderTacticalPitch('pitchSquadA', []);
  renderTacticalPitch('pitchSquadB', []);
  startLocalRound();
});

$('btnStartTournament').addEventListener('click', () => {
  const title = $('tourneyTitleInput').value.trim() || 'بطولة كأس أساطير العالم';
  const count = Number($('tourneyParticipantsCount').value) || 4;
  const humanName = $('tourneyHumanName').value.trim() || 'محمد';
  const format = $('tourneyFormat')?.value || '11';
  const category = $('tourneyCategory')?.value || 'all';
  const budget = Number($('tourneyBudget').value) || 300;

  initTournament(title, count, humanName, format, category, budget);
});

// Setup Modal Tab Switching
$('tabSolo').addEventListener('click', () => {
  $('tabSolo').classList.add('active');
  $('tabLocal').classList.remove('active');
  $('tabTournament').classList.remove('active');
  $('tabOnline').classList.remove('active');
  $('soloPanel').classList.remove('hidden');
  $('localPanel').classList.add('hidden');
  $('tournamentPanel').classList.add('hidden');
  $('onlinePanel').classList.add('hidden');
});

$('tabLocal').addEventListener('click', () => {
  $('tabLocal').classList.add('active');
  $('tabSolo').classList.remove('active');
  $('tabTournament').classList.remove('active');
  $('tabOnline').classList.remove('active');
  $('localPanel').classList.remove('hidden');
  $('soloPanel').classList.add('hidden');
  $('tournamentPanel').classList.add('hidden');
  $('onlinePanel').classList.add('hidden');
});

$('tabTournament').addEventListener('click', () => {
  $('tabTournament').classList.add('active');
  $('tabSolo').classList.remove('active');
  $('tabLocal').classList.remove('active');
  $('tabOnline').classList.remove('active');
  $('tournamentPanel').classList.remove('hidden');
  $('soloPanel').classList.add('hidden');
  $('localPanel').classList.add('hidden');
  $('onlinePanel').classList.add('hidden');
});

$('tabOnline').addEventListener('click', () => {
  $('tabOnline').classList.add('active');
  $('tabSolo').classList.remove('active');
  $('tabLocal').classList.remove('active');
  $('tabTournament').classList.remove('active');
  $('onlinePanel').classList.remove('hidden');
  $('soloPanel').classList.add('hidden');
  $('localPanel').classList.add('hidden');
  $('tournamentPanel').classList.add('hidden');
});

$('btnCreateRoom').addEventListener('click', () => {
  const hostName = $('createHostName').value.trim() || 'محمد';
  const budget = Number($('createBudget').value) || 300;
  const format = $('createFormat')?.value || '11';
  const category = $('createCategory')?.value || 'all';

  activePositions = format === '5' ? FUTSAL_POSITIONS : FORMATION_POSITIONS;
  sendWsMessage({ type: 'CREATE_ROOM', hostName, budget, roundDuration: 20, format, category });
});

$('btnJoinRoom').addEventListener('click', () => {
  const playerName = $('joinPlayerName').value.trim() || 'أحمد';
  const code = $('joinRoomCode').value.trim().toUpperCase();
  if (!code) return alert('يرجى إدخال كود الغرفة أولاً!');
  sendWsMessage({ type: 'JOIN_ROOM', playerName, code });
});

// Power-ups Button Listeners
$('pwrFreeze').addEventListener('click', () => triggerPowerUp('freeze'));
$('pwrSteal').addEventListener('click', () => triggerPowerUp('steal'));
$('pwrCash').addEventListener('click', () => triggerPowerUp('cash'));
$('pwrDiscount').addEventListener('click', () => triggerPowerUp('discount'));

// Tournament modal match handlers
$('btnPlayTourneyMatch').addEventListener('click', () => {
  if (!tournamentState) return;
  const currentRound = tournamentState.rounds[tournamentState.currentRoundIdx];
  const currentMatch = currentRound.matches[tournamentState.currentMatchIdx];

  currentMode = 'TOURNAMENT';
  const teamAName = currentMatch.teamA.name;
  const teamBName = currentMatch.teamB.name;
  const budget = tournamentState.budget || 300;
  activePositions = tournamentState.format === '5' ? FUTSAL_POSITIONS : FORMATION_POSITIONS;

  $('arenaNameA').textContent = teamAName;
  $('pitchOwnerNameA').textContent = teamAName;
  $('arenaNameB').textContent = teamBName;
  $('pitchOwnerNameB').textContent = teamBName;

  $('localControlsA').classList.add('hidden');
  $('localControlsB').classList.add('hidden');
  $('liveBidControls').classList.remove('hidden');

  powerUpsState = {
    A: { freeze: 1, steal: 1, cash: 1, discount: 1 },
    B: { freeze: 1, steal: 1, cash: 1, discount: 1 }
  };
  updatePowerUpsUI();

  localGameState = {
    roundIndex: 0,
    startBudget: budget,
    format: tournamentState.format,
    category: tournamentState.category,
    positions: activePositions,
    isAiOpponent: !currentMatch.teamB.isHuman,
    aiPersona: currentMatch.teamB.persona || 'shark',
    teamA: { name: teamAName, balance: budget, squad: [] },
    teamB: { name: teamBName, balance: budget, squad: [] },
    usedNames: new Set(),
    currentAuctionPlayer: null,
    highestBid: 5,
    highestBidder: null,
    activeTurn: 'A',
    turnRemaining: 10
  };

  $('tournamentModal').classList.add('hidden');
  renderSidebarRounds(0);
  renderTacticalPitch('pitchSquadA', []);
  renderTacticalPitch('pitchSquadB', []);
  startLocalRound();
});

$('btnSimulateTourneyMatch').addEventListener('click', () => {
  if (!tournamentState) return;
  const currentRound = tournamentState.rounds[tournamentState.currentRoundIdx];
  const currentMatch = currentRound.matches[tournamentState.currentMatchIdx];

  const scoreA = Math.floor(Math.random() * 4) + 1;
  const scoreB = Math.floor(Math.random() * 4);
  const result = {
    scoreA,
    scoreB,
    teamAName: currentMatch.teamA.name,
    teamBName: currentMatch.teamB.name
  };

  handleTournamentMatchFinished(result);
});

$('btnExitTournament').addEventListener('click', () => {
  $('tournamentModal').classList.add('hidden');
  $('setupModal').classList.remove('hidden');
});

// Quick increment buttons
document.querySelectorAll('#liveBidControls .btn-quick-inc').forEach(btn => {
  btn.addEventListener('click', () => {
    const add = Number(btn.dataset.add);
    const cur = Number($('currentHighestBid').textContent) || 5;
    if (currentMode === 'ONLINE') {
      sendWsMessage({ type: 'PLACE_BID', amount: cur + add });
    } else if (localGameState) {
      handleLocalTeamBid(localGameState.activeTurn, cur + add);
    }
  });
});

$('btnPlaceBid').addEventListener('click', () => {
  const amt = Number($('customBidInput').value);
  if (amt > 0) {
    if (currentMode === 'ONLINE') {
      sendWsMessage({ type: 'PLACE_BID', amount: amt });
    } else if (localGameState) {
      handleLocalTeamBid(localGameState.activeTurn, amt);
    }
    $('customBidInput').value = '';
  }
});

$('btnSurrenderPass').addEventListener('click', () => {
  if (currentMode === 'ONLINE') {
    if (confirm('هل أنت متأكد من الاستسلام والانسحاب من هذه الصفقة؟')) {
      sendWsMessage({ type: 'PASS_BID' });
    }
  } else if (localGameState) {
    const winnerKey = localGameState.activeTurn === 'A' ? 'B' : 'A';
    handleLocalSurrender(winnerKey, 'surrender');
  }
});

document.querySelectorAll('.btn-team-inc').forEach(btn => {
  btn.addEventListener('click', () => {
    const team = btn.dataset.team;
    const add = Number(btn.dataset.add);
    const cur = Number($('currentHighestBid').textContent) || 5;
    handleLocalTeamBid(team, cur + add);
  });
});

document.querySelectorAll('.btn-team-surrender').forEach(btn => {
  btn.addEventListener('click', () => {
    const team = btn.dataset.team;
    const winnerKey = team === 'A' ? 'B' : 'A';
    handleLocalSurrender(winnerKey, 'surrender');
  });
});

// Simulation Trigger
$('btnStartSimulation').addEventListener('click', simulateMatch);

// Rematch Actions
$('btnRequestRematch').addEventListener('click', () => {
  if (currentMode === 'ONLINE') {
    sendWsMessage({ type: 'REQUEST_REMATCH' });
    if ($('rematchStatusHint')) {
      $('rematchStatusHint').style.display = 'block';
      $('rematchStatusHint').textContent = '⏳ تم إرسال الطلب، في انتظار موافقة المنافس...';
    }
  } else if (currentMode === 'TOURNAMENT') {
    $('matchModal').classList.add('hidden');
    $('tournamentModal').classList.remove('hidden');
  } else if (localGameState) {
    if (confirm('هل ترغب في بدء مزاد وجولة جديدة من البداية؟')) {
      const budget = localGameState.startBudget || 300;
      powerUpsState = {
        A: { freeze: 1, steal: 1, cash: 1, discount: 1 },
        B: { freeze: 1, steal: 1, cash: 1, discount: 1 }
      };
      updatePowerUpsUI();

      localGameState = {
        roundIndex: 0,
        startBudget: budget,
        format: localGameState.format || '11',
        category: localGameState.category || 'all',
        positions: localGameState.positions || activePositions,
        isAiOpponent: localGameState.isAiOpponent,
        aiPersona: localGameState.aiPersona,
        teamA: { name: localGameState.teamA.name, balance: budget, squad: [] },
        teamB: { name: localGameState.teamB.name, balance: budget, squad: [] },
        usedNames: new Set(),
        currentAuctionPlayer: null,
        highestBid: 5,
        highestBidder: null,
        activeTurn: 'A',
        turnRemaining: 10
      };
      $('matchModal').classList.add('hidden');
      renderSidebarRounds(0);
      renderTacticalPitch('pitchSquadA', []);
      renderTacticalPitch('pitchSquadB', []);
      startLocalRound();
    }
  }
});

$('btnAcceptRematch').addEventListener('click', () => {
  sendWsMessage({ type: 'ACCEPT_REMATCH' });
  $('rematchConsentDialog').classList.add('hidden');
});

$('btnDeclineRematch').addEventListener('click', () => {
  sendWsMessage({ type: 'DECLINE_REMATCH' });
  $('rematchConsentDialog').classList.add('hidden');
});

$('btnCloseMatchModal').addEventListener('click', () => {
  $('matchModal').classList.add('hidden');
  if (currentMode === 'TOURNAMENT' && tournamentState) {
    $('tournamentModal').classList.remove('hidden');
  } else {
    $('setupModal').classList.remove('hidden');
  }
});

$('btnOpenSetup').addEventListener('click', () => {
  $('setupModal').classList.remove('hidden');
});

$('btnOpenRules').addEventListener('click', () => {
  alert('📋 قواعد مزاد أساطير الكرة:\n\n1. يتنافس مدربان على 11 أسطورة لتكوين تشكيلة كاملة (4-3-3) أو 5 لاعبين للصالات.\n2. كل جولة يعرض لاعب أسطوري مع باور وإحصائيات فيفا الحقيقية.\n3. استخدم كروت القدرات الخارقة (تجميد ❄️، خطف 🥷، تمويل 💰، خصم 🛡️) لقلب مجريات المزاد.\n4. الفائز بالمزاد يدفع المبلغ وتخصم من ميزانيته ويحصل على اللاعب.\n5. الخاسر أو المنسحب يحصل على لاعب بديل عشوائي مجاناً.\n6. بعد اكتمال التشكيلة، يحاكي الذكاء الاصطناعي (Gemini AI) المباراة ويحدد النتيجة والأهداف ورجل المباراة.');
});

$('soundToggle').addEventListener('click', () => {
  soundEnabled = !soundEnabled;
  $('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
});

$('btnHistoryFooter').addEventListener('click', () => {
  alert('📑 سجل الصفقات:\nيمكنك متابعة التشكيلات المحدثة مباشرة على الملاعب التكتيكية لكلا الفريقين.');
});

// Fetch LAN info & players

// ==================== 3D Holographic Card Mouse-Tracking ====================
function init3DHologramTilt() {
  const card = document.querySelector('.fifa-card');
  if (!card) return;

  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -16;
    const rotateY = ((x - centerX) / centerX) * 16;
    card.style.transform = `perspective(800px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.04, 1.04, 1.04)`;
    card.classList.add('holographic-active');
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    card.classList.remove('holographic-active');
  });
}

// ==================== Press Conference & Mind Games Engine ====================
let activeMoraleBuffA = 'balanced';

function openPressConference(onComplete) {
  const modal = $('pressConferenceModal');
  if (!modal) {
    if (onComplete) onComplete();
    return;
  }
  modal.classList.remove('hidden');

  const buttons = modal.querySelectorAll('.btn-press-statement');
  buttons.forEach(btn => {
    btn.onclick = () => {
      activeMoraleBuffA = btn.dataset.buff;
      modal.classList.add('hidden');
      playSound('powerup');

      let msg = '';
      if (activeMoraleBuffA === 'attack') msg = '🔥 تصريح ناري! ارتفعت معنويات المهاجمين (+15% قوة تسديد وإنهاء)!';
      else if (activeMoraleBuffA === 'midfield') msg = '🧠 حنكة تكتيكية! ارتفع تناغم خط الوسط والاستحواذ (+8 باور كيمياء)!';
      else if (activeMoraleBuffA === 'defense') msg = '🛡️ جدار حديدي! اكتسب حارس المرمى والدفاع تركيزاً فولاذياً (+10% تصديات)!';

      alert(msg);
      if (onComplete) onComplete();
    };
  });
}

// ==================== Interactive Penalty Shootout Engine ====================
let penaltyState = null;

function startPenaltyShootout(teamA, teamB, onComplete) {
  const modal = $('penaltyModal');
  if (!modal) return;

  $('penTeamNameA').textContent = teamA.name || 'محمد';
  $('penTeamNameB').textContent = teamB.name || 'أحمد';
  $('penScoreA').textContent = '0';
  $('penScoreB').textContent = '0';

  penaltyState = {
    teamA,
    teamB,
    scoreA: 0,
    scoreB: 0,
    kicksA: [],
    kicksB: [],
    round: 0,
    turn: 'A', // 'A' or 'B'
    isFinished: false,
    onComplete
  };

  renderPenaltyIndicators();
  $('penaltyStatusMsg').textContent = `👉 دور [${teamA.name}] للتسديد! اختر إحدى زوايا المرمى.`;
  $('btnClosePenaltyModal').classList.add('hidden');
  resetPenaltyStage();

  modal.classList.remove('hidden');
  playSound('whistle');
}

function renderPenaltyIndicators() {
  const renderDots = (kicks) => {
    let html = '';
    for (let i = 0; i < 5; i++) {
      const res = kicks[i];
      if (res === 'goal') html += '<div class="pen-dot goal"></div>';
      else if (res === 'miss') html += '<div class="pen-dot miss"></div>';
      else html += '<div class="pen-dot"></div>';
    }
    return html;
  };

  $('penIndicatorsA').innerHTML = renderDots(penaltyState.kicksA);
  $('penIndicatorsB').innerHTML = renderDots(penaltyState.kicksB);
  $('penScoreA').textContent = penaltyState.scoreA;
  $('penScoreB').textContent = penaltyState.scoreB;
}

function resetPenaltyStage() {
  const ball = $('penaltyBall');
  const keeper = $('goalKeeper');
  if (ball) {
    ball.style.bottom = '15px';
    ball.style.left = '50%';
    ball.style.transform = 'translateX(-50%)';
  }
  if (keeper) {
    keeper.className = 'goal-keeper-character';
    keeper.style.left = '50%';
    keeper.style.bottom = '0';
  }
}

function executePenaltyKick(targetCode, isHuman = true) {
  if (!penaltyState || penaltyState.isFinished) return;

  const targets = {
    TL: { left: '15%', bottom: '135px', name: 'أعلى اليسار ↖️' },
    TR: { left: '85%', bottom: '135px', name: 'أعلى اليمين ↗️' },
    BL: { left: '18%', bottom: '40px', name: 'أسفل اليسار ↙️' },
    BR: { left: '82%', bottom: '40px', name: 'أسفل اليمين ↘️' },
    C:  { left: '50%', bottom: '90px', name: 'بانينكا في المنتصف 🎯' }
  };

  const chosen = targets[targetCode] || targets.C;
  const ball = $('penaltyBall');
  const keeper = $('goalKeeper');

  // Keeper dive selection
  const diveOptions = ['TL', 'TR', 'BL', 'BR', 'C'];
  const keeperDive = diveOptions[Math.floor(Math.random() * diveOptions.length)];

  // Animate Ball
  if (ball) {
    ball.style.bottom = chosen.bottom;
    ball.style.left = chosen.left;
  }

  // Animate Keeper
  if (keeper) {
    if (keeperDive === 'TL') keeper.className = 'goal-keeper-character dive-top-left';
    else if (keeperDive === 'TR') keeper.className = 'goal-keeper-character dive-top-right';
    else if (keeperDive === 'BL') keeper.className = 'goal-keeper-character dive-left';
    else if (keeperDive === 'BR') keeper.className = 'goal-keeper-character dive-right';
  }

  const isGoal = (targetCode !== keeperDive) || (targetCode === 'C' && Math.random() > 0.4);

  setTimeout(() => {
    if (isGoal) {
      playSound('goal');
      if (penaltyState.turn === 'A') {
        penaltyState.scoreA++;
        penaltyState.kicksA.push('goal');
      } else {
        penaltyState.scoreB++;
        penaltyState.kicksB.push('goal');
      }
      $('penaltyStatusMsg').textContent = `⚽ جوووووول صاروخي رائع (${chosen.name})!`;
    } else {
      playSound('whistle');
      if (penaltyState.turn === 'A') {
        penaltyState.kicksA.push('miss');
      } else {
        penaltyState.kicksB.push('miss');
      }
      $('penaltyStatusMsg').textContent = `🧤 تصدي إعجازي وتألق خيالي من حارس المرمى!`;
    }

    renderPenaltyIndicators();
    checkPenaltyOutcome();
  }, 450);
}

function checkPenaltyOutcome() {
  const kA = penaltyState.kicksA.length;
  const kB = penaltyState.kicksB.length;
  const sA = penaltyState.scoreA;
  const sB = penaltyState.scoreB;

  let winner = null;

  if (kA >= 5 && kB >= 5 && kA === kB) {
    if (sA > sB) winner = penaltyState.teamA;
    else if (sB > sA) winner = penaltyState.teamB;
  } else if (kA === 5 && kB === 4 && sA > sB + 1) {
    winner = penaltyState.teamA;
  } else if (kB === 5 && kA === 5 && sB > sA) {
    winner = penaltyState.teamB;
  }

  if (winner) {
    penaltyState.isFinished = true;
    $('penaltyStatusMsg').textContent = `🏆 انتهت ركلات الترجيح بفوز [${winner.name}] بنتيجة (${sA} - ${sB})!`;
    $('btnClosePenaltyModal').classList.remove('hidden');
    $('modalScoreA').textContent = sA;
    $('modalScoreB').textContent = sB;
    $('modalWinnerTitle').textContent = `🏆 فوز ${winner.name} بركلات الترجيح (${sA} - ${sB})`;
    return;
  }

  // Next kick
  setTimeout(() => {
    resetPenaltyStage();
    if (penaltyState.turn === 'A') {
      penaltyState.turn = 'B';
      $('penaltyStatusMsg').textContent = `🤖 دور [${penaltyState.teamB.name}] للتسديد...`;
      // AI automated kick
      setTimeout(() => {
        const codes = ['TL', 'TR', 'BL', 'BR', 'C'];
        const aiChoice = codes[Math.floor(Math.random() * codes.length)];
        executePenaltyKick(aiChoice, false);
      }, 1000);
    } else {
      penaltyState.turn = 'A';
      $('penaltyStatusMsg').textContent = `👉 دورك أنت للتسديد! اختر إحدى زوايا المرمى.`;
    }
  }, 1400);
}

// ==================== Match Heatmaps & Tactical Analytics ====================
function renderMatchAnalytics(teamA, teamB, scoreA, scoreB) {
  const nameA = teamA?.name || 'محمد';
  const nameB = teamB?.name || 'أحمد';

  if ($('xgTeamAName')) $('xgTeamAName').textContent = nameA;
  if ($('xgTeamBName')) $('xgTeamBName').textContent = nameB;

  const rateA = Math.round((teamA?.squad || []).reduce((s, p) => s + (p.rating || 88), 0) / (teamA?.squad?.length || 1));
  const rateB = Math.round((teamB?.squad || []).reduce((s, p) => s + (p.rating || 88), 0) / (teamB?.squad?.length || 1));

  const xgA = Math.max(0.4, Number(((rateA - 70) * 0.05 + scoreA * 0.45 + (Math.random() * 0.4)).toFixed(2)));
  const xgB = Math.max(0.4, Number(((rateB - 70) * 0.05 + scoreB * 0.45 + (Math.random() * 0.4)).toFixed(2)));

  const totalXg = xgA + xgB;
  const pctA = Math.round((xgA / totalXg) * 100);
  const pctB = 100 - pctA;

  if ($('xgBarA')) $('xgBarA').style.width = `${pctA}%`;
  if ($('xgBarB')) $('xgBarB').style.width = `${pctB}%`;
  if ($('xgValA')) $('xgValA').textContent = `${xgA} xG (${pctA}%)`;
  if ($('xgValB')) $('xgValB').textContent = `${xgB} xG (${pctB}%)`;

  // Heatmap Zone percentages
  const leftPct = 30 + Math.floor(Math.random() * 12);
  const rightPct = 25 + Math.floor(Math.random() * 10);
  const centerPct = 100 - (leftPct + rightPct);

  if ($('heatLeftVal')) $('heatLeftVal').textContent = `${leftPct}%`;
  if ($('heatCenterVal')) $('heatCenterVal').textContent = `${centerPct}%`;
  if ($('heatRightVal')) $('heatRightVal').textContent = `${rightPct}%`;

  // Player individual match performance ratings
  const allPlayers = [...(teamA?.squad || []), ...(teamB?.squad || [])];
  const grid = $('playerRatingsGrid');
  if (grid) {
    grid.innerHTML = allPlayers.slice(0, 12).map(p => {
      const isScorer = p.rating >= 90;
      const baseR = (p.rating / 10) - 1.5;
      const finalRating = Math.min(9.9, Math.max(6.2, Number((baseR + (isScorer ? 1.4 : 0.4) + Math.random() * 0.8).toFixed(1))));
      return `
        <div class="rating-badge-card">
          <span style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${esc(p.name)}</span>
          <span class="rating-score-pill">⭐ ${finalRating}</span>
        </div>
      `;
    }).join('');
  }
}


async function initApp() {
  try {
    const [netRes, pRes] = await Promise.all([
      fetch('/api/network-info'),
      fetch('/api/players')
    ]);
    if (netRes.ok) {
      const net = await netRes.json();
      $('lanUrlDisplay').textContent = net.lanUrl;
      $('btnCopyLanUrl').onclick = () => {
        navigator.clipboard.writeText(net.lanUrl);
        alert(`تم نسخ رابط الواي فاي:\n${net.lanUrl}`);
      };
    }
    if (pRes.ok) {
      playersData = await pRes.json();
    }
  } catch (e) {}

  updatePowerUpsUI();
  renderSidebarRounds(0);
  renderTacticalPitch('pitchSquadA', []);
  renderTacticalPitch('pitchSquadB', []);
  initWebSocket();
  init3DHologramTilt();
}

// ==================== Mobile application shell ====================
function initMobileGameShell() {
  const navItems = [...document.querySelectorAll('[data-mobile-view]')];
  const setView = (view, shouldScroll = true) => {
    document.body.dataset.mobileView = view;
    navItems.forEach(item => {
      const selected = item.dataset.mobileView === view;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-current', selected ? 'page' : 'false');
    });
    if (shouldScroll) window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  setView('auction', false);
  navItems.forEach(item => item.addEventListener('click', () => {
    setView(item.dataset.mobileView);
    if (navigator.vibrate) navigator.vibrate(18);
  }));

  // Subtle tactile feedback makes the bid controls feel like game controls.
  document.addEventListener('click', event => {
    if (!event.target.closest('button')) return;
    if (navigator.vibrate && matchMedia('(max-width: 760px)').matches) navigator.vibrate(10);
  }, { passive: true });

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js').catch(() => {}));
  }
}


// Tab switching in Match Result Modal
if ($('tabMatchEvents')) {
  $('tabMatchEvents').addEventListener('click', () => {
    $('tabMatchEvents').classList.add('active');
    $('tabMatchAnalytics').classList.remove('active');
    $('matchEventsContent').classList.remove('hidden');
    $('matchAnalyticsContent').classList.add('hidden');
  });
}

if ($('tabMatchAnalytics')) {
  $('tabMatchAnalytics').addEventListener('click', () => {
    $('tabMatchAnalytics').classList.add('active');
    $('tabMatchEvents').classList.remove('active');
    $('matchAnalyticsContent').classList.remove('hidden');
    $('matchEventsContent').classList.add('hidden');
  });
}

// Penalty Shootout target buttons
document.querySelectorAll('.btn-shoot-target').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.target;
    executePenaltyKick(target, true);
  });
});

if ($('btnClosePenaltyModal')) {
  $('btnClosePenaltyModal').addEventListener('click', () => {
    $('penaltyModal').classList.add('hidden');
    $('matchModal').classList.remove('hidden');
  });
}


initMobileGameShell();
initApp();
