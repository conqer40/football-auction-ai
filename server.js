import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { WebSocketServer, WebSocket } from 'ws';
import { players, coaches, positions, positionLabels } from './data/players.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadEnv(file = path.join(__dirname, '.env')) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const idx = trimmed.indexOf('=');
    if (idx < 0) continue;
    const key = trimmed.slice(0, idx).trim();
    let value = trimmed.slice(idx + 1).trim();
    value = value.replace(/^['"]|['"]$/g, '');
    if (!(key in process.env)) process.env[key] = value;
  }
}
loadEnv();

const PORT = Number(process.env.PORT || 3000);
const MODEL = process.env.GEMINI_MODEL || 'gemini-flash-latest';
const PUBLIC = path.join(__dirname, 'public');

const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function json(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(data));
}

function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

// ==================== نظام حساب الكيمياء والتناغم (Club & Nation Chemistry) ====================
function calculateSquadChemistry(squad = []) {
  if (!squad.length) return { score: 0, boostPower: 0, summaryText: 'بدون كيمياء' };

  const clubCounts = {};
  const nationCounts = {};

  squad.forEach(p => {
    const club = (p.club || '').split('/')[0].trim();
    if (club) clubCounts[club] = (clubCounts[club] || 0) + 1;
    if (p.flag) nationCounts[p.flag] = (nationCounts[p.flag] || 0) + 1;
  });

  let chemPoints = 0;
  const highlights = [];

  // روابط الأندية
  for (const [club, count] of Object.entries(clubCounts)) {
    if (count >= 4) { chemPoints += 12; highlights.push(`رباعي ${club}`); }
    else if (count === 3) { chemPoints += 8; highlights.push(`ثلاثي ${club}`); }
    else if (count === 2) { chemPoints += 4; highlights.push(`ثنائي ${club}`); }
  }

  // روابط المنتخبات
  for (const [flag, count] of Object.entries(nationCounts)) {
    if (count >= 4) { chemPoints += 9; highlights.push(`رباعي ${flag}`); }
    else if (count === 3) { chemPoints += 6; highlights.push(`ثلاثي ${flag}`); }
    else if (count === 2) { chemPoints += 3; highlights.push(`ثنائي ${flag}`); }
  }

  chemPoints = Math.min(33, chemPoints);
  const boostPower = Math.round((chemPoints / 33) * 10);
  const summaryText = highlights.length ? highlights.join(' · ') : 'كيمياء فردية متنوعة';

  return { score: chemPoints, boostPower, summaryText };
}

// ==================== محاكاة المباراة المحلية (Local Fallback) ====================
function localSimulation(payload) {
  const chemA = calculateSquadChemistry(payload.teamA.squad || []);
  const chemB = calculateSquadChemistry(payload.teamB.squad || []);

  const teamPower = (team, chemBoost) => {
    const sq = Array.isArray(team.squad) ? team.squad : [];
    const avgRating = sq.reduce((sum, p) => sum + Number(p.rating || 88), 0) / Math.max(sq.length, 1);
    const coachRating = Number(team.coach?.rating || 88);
    return avgRating * 0.80 + coachRating * 0.15 + chemBoost * 0.75;
  };

  const a = payload.teamA;
  const b = payload.teamB;
  const pa = teamPower(a, chemA.boostPower);
  const pb = teamPower(b, chemB.boostPower);
  const delta = pa - pb;
  const seed = Math.sin(pa * 19.33 + pb * 11.27 + (a.balance || 0) * 0.13 + (b.balance || 0) * 0.09) * 10000;
  const jitter = seed - Math.floor(seed);

  let goalsA = clamp(Math.round(2.5 + delta / 4.2 + (jitter - 0.5) * 2.2), 0, 7);
  let goalsB = clamp(Math.round(2.5 - delta / 4.2 + (0.5 - jitter) * 1.9), 0, 7);
  if (goalsA === goalsB) {
    if (pa >= pb) goalsA++;
    else goalsB++;
  }
  goalsA = clamp(goalsA, 0, 7);
  goalsB = clamp(goalsB, 0, 7);

  const pickScorer = (team, i) => {
    const attacking = (team.squad || []).filter(p => ['ST', 'LW', 'RW', 'CAM', 'CM'].includes(p.position));
    const pool = attacking.length ? attacking : (team.squad || [{ name: 'لاعب هداف' }]);
    return pool[(i * 3 + Math.floor(Math.abs(seed))) % pool.length]?.name || 'لاعب';
  };

  const pickAssist = (team, i, scorer) => {
    const pool = (team.squad || []).filter(p => p.name !== scorer && ['RW', 'LW', 'CAM', 'CM', 'RB', 'LB', 'CDM'].includes(p.position));
    return pool[(i * 5 + 1) % Math.max(pool.length, 1)]?.name || null;
  };

  const events = [];
  const total = goalsA + goalsB;
  let remainingA = goalsA;
  let remainingB = goalsB;

  for (let i = 0; i < total; i++) {
    let team;
    if (!remainingA) team = b;
    else if (!remainingB) team = a;
    else if ((i + Math.floor(Math.abs(seed))) % 2 === 0) team = a;
    else team = b;

    if (team === a) remainingA--; else remainingB--;
    const minute = clamp(6 + Math.round(((i + 1) * 82) / Math.max(total, 1)) + (i % 4), 1, 90);
    const scorer = pickScorer(team, i);
    events.push({ minute, team: team.name, scorer, assist: pickAssist(team, i, scorer) });
  }

  events.sort((x, y) => x.minute - y.minute);
  const winner = goalsA > goalsB ? a.name : (goalsB > goalsA ? b.name : 'تعادل');
  const motm = pickScorer(goalsA >= goalsB ? a : b, 0);

  return {
    source: 'local',
    winner,
    scoreA: goalsA,
    scoreB: goalsB,
    events,
    motm,
    chemA,
    chemB,
    possessionA: clamp(Math.round(50 + delta * 1.9), 35, 65),
    shotsA: clamp(10 + goalsA * 2 + Math.round(delta / 2), 6, 25),
    shotsB: clamp(10 + goalsB * 2 - Math.round(delta / 2), 6, 25),
    summary: `مباراة قمة ملحمية! ${winner} نجح في حسم اللقاء بنتيجة ${goalsA} - ${goalsB} بفضل قوة التناغم والكيمياء (${chemA.score}/33 مقابل ${chemB.score}/33) وتألق خط الهجوم وحنكة المدرب.`
  };
}

const responseSchema = {
  type: 'OBJECT',
  properties: {
    winner: { type: 'STRING' },
    scoreA: { type: 'INTEGER' },
    scoreB: { type: 'INTEGER' },
    events: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          minute: { type: 'INTEGER' },
          team: { type: 'STRING' },
          scorer: { type: 'STRING' },
          assist: { type: 'STRING', nullable: true }
        },
        required: ['minute', 'team', 'scorer', 'assist']
      }
    },
    motm: { type: 'STRING' },
    possessionA: { type: 'INTEGER' },
    shotsA: { type: 'INTEGER' },
    shotsB: { type: 'INTEGER' },
    summary: { type: 'STRING' }
  },
  required: ['winner', 'scoreA', 'scoreB', 'events', 'motm', 'possessionA', 'shotsA', 'shotsB', 'summary']
};

async function simulateWithGemini(payload) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return localSimulation(payload);

  const chemA = calculateSquadChemistry(payload.teamA.squad || []);
  const chemB = calculateSquadChemistry(payload.teamB.squad || []);

  const prompt = `أنت محلل ومحاكي مباريات كرة قدم أسطوري باللغة العربية لمباراة قمة خيالية بين فريقين يضمان أساطير كرة القدم من عام 2000 حتى الآن.
قم بتحليل الفريقين بدقة بناءً على جودة الـ Prime للتشكيلتين، التجانس والكيمياء (Club & Nation Chemistry)، والتكتيك الفني للمدرب.
عامل التناغم والكيمياء:
- كيمياء ${payload.teamA.name}: (${chemA.score}/33 كيمياء - روابط: ${chemA.summaryText} - بونص باور: +${chemA.boostPower})
- كيمياء ${payload.teamB.name}: (${chemB.score}/33 كيمياء - روابط: ${chemB.summaryText} - بونص باور: +${chemB.boostPower})

حدد الفائز (winner) واسم فريقه بدقة، والنتيجة (scoreA و scoreB)، ومن سجل كل هدف (Scorer) وصانع الهدف (Assist) من بين أسماء اللاعبين الموجودين حصراً في تشكيلة الفريق، ودقيقة كل هدف.
حدد رجل المباراة (MOTM)، نسبة الاستحواذ للفريق الأول (possessionA) بين 35 و65، وعدد التسديدات، وملخص تحليلي ممتع باللغة العربية يصف سيناريو المباراة وكيف أثر التناغم بين نجوم النادي أو المنتخب على سير المباراة.

الفريق الأول (${payload.teamA.name}):
المدرب: ${payload.teamA.coach?.name || 'غير محدد'} (${payload.teamA.coach?.style || ''} - تقييم ${payload.teamA.coach?.rating || 90})
التشكيلة: ${JSON.stringify(payload.teamA.squad)}

الفريق الثاني (${payload.teamB.name}):
المدرب: ${payload.teamB.coach?.name || 'غير محدد'} (${payload.teamB.coach?.style || ''} - تقييم ${payload.teamB.coach?.rating || 90})
التشكيلة: ${JSON.stringify(payload.teamB.squad)}`;

  const modelsToTry = Array.from(new Set([MODEL, 'gemini-flash-lite-latest', 'gemini-3.6-flash', 'gemini-3.7-flash', 'gemini-flash-latest']));
  let lastError = null;

  for (const targetModel of modelsToTry) {
    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(targetModel)}:generateContent?key=${encodeURIComponent(key)}`;
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: responseSchema,
            temperature: 0.7,
            maxOutputTokens: 2048
          }
        })
      });
      if (!r.ok) {
        const errText = await r.text();
        throw new Error(`Gemini (${targetModel}) HTTP ${r.status}: ${errText}`);
      }
      const data = await r.json();
      const text = data?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || '';
      if (!text) throw new Error(`Gemini (${targetModel}) returned empty content`);
      const parsed = JSON.parse(text);
      return { ...parsed, source: 'gemini', model: targetModel };
    } catch (err) {
      console.error(`Attempt with model ${targetModel} failed:`, err.message);
      lastError = err;
    }
  }

  throw lastError || new Error('فشلت محاولات الاتصال بـ Gemini');
}

function safePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  const rel = clean === '/' ? 'index.html' : clean.replace(/^\/+/, '');
  const full = path.normalize(path.join(PUBLIC, rel));
  if (!full.startsWith(PUBLIC)) return null;
  return full;
}

const rooms = new Map();

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 5; i++) code += chars[Math.floor(Math.random() * chars.length)];
  return rooms.has(code) ? generateRoomCode() : code;
}

function getAvailablePlayerForPosition(pos, usedNames, category = 'all') {
  let available = players.filter(p => p.position === pos && !usedNames.has(p.name));
  if (category && category !== 'all') {
    const catMatches = available.filter(p => p.categories && p.categories.includes(category));
    if (catMatches.length > 0) available = catMatches;
  }
  return shuffle(available)[0] || null;
}

function getRandomAlternativeForPosition(pos, excludeName, usedNames, category = 'all') {
  let available = players.filter(p => p.position === pos && p.name !== excludeName && !usedNames.has(p.name));
  if (category && category !== 'all') {
    const catMatches = available.filter(p => p.categories && p.categories.includes(category));
    if (catMatches.length > 0) available = catMatches;
  }
  return shuffle(available)[0] || null;
}

function assignCoachForBalance(balance, startBudget, excludeCoachName = null) {
  const ratio = balance / Math.max(startBudget, 1);
  const idx = ratio >= 0.55 ? 0 : ratio >= 0.4 ? 2 : ratio >= 0.28 ? 4 : ratio >= 0.18 ? 6 : ratio >= 0.08 ? 8 : 10;
  let candidates = coaches.slice(idx, Math.min(idx + 4, coaches.length));
  if (excludeCoachName) {
    const filtered = candidates.filter(c => c.name !== excludeCoachName);
    if (filtered.length > 0) candidates = filtered;
    else candidates = coaches.filter(c => c.name !== excludeCoachName);
  }
  return shuffle(candidates)[0] || coaches[coaches.length - 1];
}

function broadcastToRoom(room, messageObj) {
  const payload = JSON.stringify(messageObj);
  if (room.hostWs && room.hostWs.readyState === WebSocket.OPEN) {
    room.hostWs.send(payload);
  }
  if (room.guestWs && room.guestWs.readyState === WebSocket.OPEN) {
    room.guestWs.send(payload);
  }
}

function createRoom(hostName, budget = 300, roundDuration = 20, matchFormat = '11', category = 'all') {
  const code = generateRoomCode();
  const posList = matchFormat === '5' ? futsalPositions : positions;
  const room = {
    code,
    status: 'LOBBY',
    startBudget: Number(budget) || 300,
    roundDuration: Number(roundDuration) || 20,
    matchFormat: matchFormat || '11',
    category: category || 'all',
    positions: posList,
    currentRoundIndex: 0,
    currentAuctionPlayer: null,
    highestBid: 0,
    highestBidder: null,
    timerRemaining: 0,
    timerInterval: null,
    usedPlayerNames: new Set(),
    history: [],
    teamA: { id: 'A', name: hostName || 'المضيف', balance: Number(budget) || 300, squad: [], coach: null },
    teamB: { id: 'B', name: 'في انتظار المنافس...', balance: Number(budget) || 300, squad: [], coach: null },
    hostWs: null,
    guestWs: null,
    matchResult: null,
    rematchVotes: new Set()
  };
  rooms.set(code, room);
  return room;
}

function startAuctionRound(room) {
  const posList = room.positions || (room.matchFormat === '5' ? futsalPositions : positions);
  if (room.currentRoundIndex >= posList.length) {
    finishAuction(room);
    return;
  }

  const currentPos = posList[room.currentRoundIndex];
  const auctionPlayer = getAvailablePlayerForPosition(currentPos, room.usedPlayerNames, room.category);

  if (!auctionPlayer) {
    broadcastToRoom(room, { type: 'ERROR', message: 'عذراً، نفذت بطاقات هذا المركز!' });
    return;
  }

  room.currentAuctionPlayer = auctionPlayer;
  room.usedPlayerNames.add(auctionPlayer.name);
  room.highestBid = 5;
  room.highestBidder = null;
  room.activeTurn = room.currentRoundIndex % 2 === 0 ? 'A' : 'B';
  room.turnRemaining = room.roundDuration || 10;
  room.status = 'AUCTION';

  if (room.timerInterval) clearInterval(room.timerInterval);

  broadcastToRoom(room, {
    type: 'ROUND_STARTED',
    roundIndex: room.currentRoundIndex + 1,
    totalRounds: posList.length,
    position: currentPos,
    positionLabel: positionLabels[currentPos],
    player: auctionPlayer,
    highestBid: room.highestBid,
    highestBidder: null,
    activeTurn: room.activeTurn,
    turnRemaining: room.turnRemaining,
    teamA: { name: room.teamA.name, balance: room.teamA.balance, squad: room.teamA.squad },
    teamB: { name: room.teamB.name, balance: room.teamB.balance, squad: room.teamB.squad }
  });

  room.timerInterval = setInterval(() => {
    room.turnRemaining--;
    broadcastToRoom(room, {
      type: 'TIMER_TICK',
      activeTurn: room.activeTurn,
      turnRemaining: room.turnRemaining
    });

    if (room.turnRemaining <= 0) {
      clearInterval(room.timerInterval);
      room.timerInterval = null;
      // انتهاء الـ 10 ثوانٍ للاعب الحالي = فوز الطرف الآخر
      const opponentKey = room.activeTurn === 'A' ? 'B' : 'A';
      endAuctionRound(room, opponentKey, 'timeout');
    }
  }, 1000);
}

function endAuctionRound(room, forcedWinnerKey = null, reason = 'timer') {
  let winnerKey = forcedWinnerKey || room.highestBidder;
  let winningAmount = room.highestBid;

  if (!winnerKey) {
    winnerKey = room.currentRoundIndex % 2 === 0 ? 'A' : 'B';
    winningAmount = 5;
  }

  const winner = winnerKey === 'A' ? room.teamA : room.teamB;
  const loser = winnerKey === 'A' ? room.teamB : room.teamA;

  if (winningAmount > winner.balance) {
    winningAmount = winner.balance;
  }

  winner.balance -= winningAmount;
  winner.squad.push({ ...room.currentAuctionPlayer, source: 'auction', price: winningAmount });

  const randomAlternative = getAvailablePlayerForPosition(room.currentAuctionPlayer.position, room.usedPlayerNames, room.currentAuctionPlayer.name);
  if (randomAlternative) {
    room.usedPlayerNames.add(randomAlternative.name);
    loser.squad.push({ ...randomAlternative, source: 'random', price: 0 });
  }

  const roundData = {
    round: room.currentRoundIndex + 1,
    position: room.currentAuctionPlayer.position,
    auctionPlayer: room.currentAuctionPlayer,
    winnerName: winner.name,
    winnerKey,
    price: winningAmount,
    loserName: loser.name,
    loserPlayer: randomAlternative,
    reason: reason // 'surrender' or 'timer'
  };
  room.history.push(roundData);

  if (room.timerInterval) {
    clearInterval(room.timerInterval);
    room.timerInterval = null;
  }

  broadcastToRoom(room, {
    type: 'ROUND_RESULT',
    result: roundData,
    autoNextSeconds: 4,
    teamA: { name: room.teamA.name, balance: room.teamA.balance, squad: room.teamA.squad },
    teamB: { name: room.teamB.name, balance: room.teamB.balance, squad: room.teamB.squad }
  });

  // الانتقال التلقائي للجولة التالية أو التشكيلة النهائية بعد 3.5 ثوانٍ
  if (room.nextRoundTimeout) clearTimeout(room.nextRoundTimeout);
  room.nextRoundTimeout = setTimeout(() => {
    if (room.currentRoundIndex + 1 < positions.length) {
      room.currentRoundIndex++;
      startAuctionRound(room);
    } else {
      finishAuction(room);
    }
  }, 3500);
}

function finishAuction(room) {
  const coachA = assignCoachForBalance(room.teamA.balance, room.startBudget);
  const coachB = assignCoachForBalance(room.teamB.balance, room.startBudget, coachA ? coachA.name : null);
  room.teamA.coach = coachA;
  room.teamB.coach = coachB;
  room.status = 'FINAL_LINEUP';

  broadcastToRoom(room, {
    type: 'FINAL_LINEUP',
    teamA: room.teamA,
    teamB: room.teamB
  });

  // بعد عرض المدربين لحظيًا تبدأ المباراة تلقائيًا لكل لاعبي الغرفة.
  setTimeout(() => {
    if (room.status === 'FINAL_LINEUP') runRoomSimulation(room);
  }, 1400);
}

async function runRoomSimulation(room) {
  room.status = 'MATCH_SIMULATING';
  broadcastToRoom(room, { type: 'MATCH_SIMULATING' });

  try {
    const result = await simulateWithGemini({ teamA: room.teamA, teamB: room.teamB });
    room.matchResult = result;
    room.status = 'MATCH_DONE';
    broadcastToRoom(room, { type: 'MATCH_RESULT', result });
  } catch (err) {
    console.error('Gemini error, using fallback:', err.message);
    const fallback = localSimulation({ teamA: room.teamA, teamB: room.teamB });
    fallback.warning = 'تعذر الاتصال بـ Gemini، تم تشغيل المحاكاة التكتيكية المحلية.';
    room.matchResult = fallback;
    room.status = 'MATCH_DONE';
    broadcastToRoom(room, { type: 'MATCH_RESULT', result: fallback });
  }
}

function getLocalNetworkIp() {
  try {
    const ifaces = os.networkInterfaces();
    for (const name of Object.keys(ifaces)) {
      for (const iface of ifaces[name]) {
        const isIpv4 = (iface.family === 'IPv4' || iface.family === 4);
        if (isIpv4 && !iface.internal && (iface.address.startsWith('192.168.') || iface.address.startsWith('10.') || iface.address.startsWith('172.'))) {
          return iface.address;
        }
      }
    }
    for (const name of Object.keys(ifaces)) {
      for (const iface of ifaces[name]) {
        const isIpv4 = (iface.family === 'IPv4' || iface.family === 4);
        if (isIpv4 && !iface.internal) {
          return iface.address;
        }
      }
    }
  } catch (e) {}
  return 'localhost';
}

// ==================== HTTP Server ====================
const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

    if (req.method === 'GET' && url.pathname === '/api/network-info') {
      const ip = getLocalNetworkIp();
      return json(res, 200, { localIp: ip, port: currentPort, lanUrl: `http://${ip}:${currentPort}` });
    }

    if (req.method === 'GET' && url.pathname === '/api/status') {
      const isKeySet = Boolean(process.env.GEMINI_API_KEY);
      return json(res, 200, { ok: true, geminiConfigured: isKeySet, model: MODEL });
    }

    if (req.method === 'GET' && url.pathname === '/api/players') {
      return json(res, 200, { players, coaches, positions, positionLabels });
    }

    if (req.method === 'POST' && url.pathname === '/api/simulate') {
      let data = '';
      req.on('data', chunk => { data += chunk; });
      req.on('end', async () => {
        try {
          const payload = JSON.parse(data || '{}');
          if (!payload?.teamA?.squad?.length || !payload?.teamB?.squad?.length) {
            return json(res, 400, { error: 'التشكيلتان غير مكتملتين.' });
          }
          try {
            return json(res, 200, await simulateWithGemini(payload));
          } catch (e) {
            console.error(e.message);
            return json(res, 200, { ...localSimulation(payload), warning: 'تعذر الاتصال بـ Gemini، تم استخدام المحاكاة المحلية.' });
          }
        } catch (e) {
          json(res, 400, { error: 'Invalid JSON' });
        }
      });
      return;
    }

    if (req.method !== 'GET') return json(res, 405, { error: 'Method not allowed' });

    let file = safePath(url.pathname);
    if (!file) return json(res, 403, { error: 'Forbidden' });
    if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) file = path.join(PUBLIC, 'index.html');
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream', 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=3600' });
    fs.createReadStream(file).pipe(res);
  } catch (e) {
    console.error(e);
    json(res, 500, { error: 'Server error' });
  }
});

// ==================== WebSocket Server (Multiplayer Rooms) ====================
const wss = new WebSocketServer({ server });

wss.on('connection', (ws) => {
  let userRoomCode = null;
  let userRole = null; // 'A' or 'B'

  ws.on('message', (messageRaw) => {
    try {
      const msg = JSON.parse(messageRaw.toString());

      // 1. إنشاء غرفة جديدة
      if (msg.type === 'CREATE_ROOM') {
        const room = createRoom(msg.hostName, msg.budget, msg.roundDuration, msg.format || '11', msg.category || 'all');
        room.hostWs = ws;
        userRoomCode = room.code;
        userRole = 'A';

        ws.send(JSON.stringify({
          type: 'ROOM_CREATED',
          code: room.code,
          role: 'A',
          room: {
            code: room.code,
            status: room.status,
            startBudget: room.startBudget,
            matchFormat: room.matchFormat,
            category: room.category,
            teamA: room.teamA,
            teamB: room.teamB
          }
        }));
      }

      // 2. الانضمام إلى غرفة موجودة
      else if (msg.type === 'JOIN_ROOM') {
        const code = (msg.code || '').trim().toUpperCase();
        const room = rooms.get(code);

        if (!room) {
          return ws.send(JSON.stringify({ type: 'ERROR', message: 'كود الغرفة غير صحيح أو الغرفة غير موجودة!' }));
        }

        if (room.guestWs && room.guestWs.readyState === WebSocket.OPEN) {
          return ws.send(JSON.stringify({ type: 'ERROR', message: 'الغرفة ممتلئة بالفعل (لاعبين اثنين)!' }));
        }

        room.guestWs = ws;
        userRoomCode = room.code;
        userRole = 'B';
        room.teamB.name = (msg.playerName || '').trim() || 'المنافس';

        ws.send(JSON.stringify({
          type: 'JOINED_ROOM',
          code: room.code,
          role: 'B',
          room: {
            code: room.code,
            status: room.status,
            startBudget: room.startBudget,
            matchFormat: room.matchFormat,
            category: room.category,
            teamA: room.teamA,
            teamB: room.teamB
          }
        }));

        // إشعار المضيف بانضمام اللاعب الثاني وبدء المزاد فوراً
        broadcastToRoom(room, {
          type: 'PLAYER_JOINED',
          teamA: room.teamA,
          teamB: room.teamB
        });

        // بدء المزاد تلقائياً فور اكتمال اللاعبين في الغرفة
        room.currentRoundIndex = 0;
        room.usedPlayerNames.clear();
        room.history = [];
        room.teamA.squad = [];
        room.teamB.squad = [];
        room.teamA.balance = room.startBudget;
        room.teamB.balance = room.startBudget;

        setTimeout(() => {
          if (room.status === 'LOBBY' || room.status === 'ROUND_RESULT') {
            startAuctionRound(room);
          }
        }, 1200);
      }

      // 3. بدء المزاد يدوياً إذا طلب المضيف
      else if (msg.type === 'START_AUCTION') {
        const room = rooms.get(userRoomCode);
        if (room && userRole === 'A') {
          room.currentRoundIndex = 0;
          room.usedPlayerNames.clear();
          room.history = [];
          room.teamA.squad = [];
          room.teamB.squad = [];
          room.teamA.balance = room.startBudget;
          room.teamB.balance = room.startBudget;
          startAuctionRound(room);
        }
      }

      // 4. تقديم مزايدة (Place Bid)
      else if (msg.type === 'PLACE_BID') {
        const room = rooms.get(userRoomCode);
        if (room && room.status === 'AUCTION') {
          if (userRole !== room.activeTurn) {
            return ws.send(JSON.stringify({ type: 'ERROR', message: '⏳ ليس دورك الآن! انتظر حتى يزايد أو ينسحب المنافس.' }));
          }

          const amount = Math.floor(Number(msg.amount));
          const currentBidderTeam = userRole === 'A' ? room.teamA : room.teamB;

          if (amount <= room.highestBid) {
            return ws.send(JSON.stringify({ type: 'ERROR', message: `المزايدة يجب أن تكون أكبر من ${room.highestBid}M!` }));
          }
          if (amount > currentBidderTeam.balance) {
            return ws.send(JSON.stringify({ type: 'ERROR', message: `رصيدك لا يكفي! رصيدك المتاح: ${currentBidderTeam.balance}M` }));
          }

          room.highestBid = amount;
          room.highestBidder = userRole;

          // تبديل الدور فوراً للطرف الآخر وإعطاؤه 10 ثوانٍ جديدة كاملة
          room.activeTurn = userRole === 'A' ? 'B' : 'A';
          room.turnRemaining = 10;

          broadcastToRoom(room, {
            type: 'BID_UPDATE',
            highestBid: room.highestBid,
            highestBidder: room.highestBidder,
            bidderName: currentBidderTeam.name,
            activeTurn: room.activeTurn,
            turnRemaining: room.turnRemaining
          });
        }
      }

      // 4.5. استسلام / انسحاب من الصفقة (Pass / Fold)
      else if (msg.type === 'PASS_BID') {
        const room = rooms.get(userRoomCode);
        if (room && room.status === 'AUCTION') {
          if (userRole !== room.activeTurn) {
            return ws.send(JSON.stringify({ type: 'ERROR', message: '⏳ ليس دورك الآن!' }));
          }
          const opponentKey = userRole === 'A' ? 'B' : 'A';
          endAuctionRound(room, opponentKey, 'surrender');
        }
      }

      // 5. الجولة التالية (Next Round)
      else if (msg.type === 'NEXT_ROUND') {
        const room = rooms.get(userRoomCode);
        if (room && userRole === 'A' && room.status === 'ROUND_RESULT') {
          room.currentRoundIndex++;
          startAuctionRound(room);
        }
      }

      // 6. بدء محاكاة المباراة بالذكاء الاصطناعي
      else if (msg.type === 'SIMULATE_MATCH') {
        const room = rooms.get(userRoomCode);
        if (room && (userRole === 'A' || userRole === 'B')) {
          runRoomSimulation(room);
        }
      }

      // 6.5. طلب إعادة المزاد وجولة جديدة (بموافقة الطرفين)
      else if (msg.type === 'REQUEST_REMATCH' || msg.type === 'ACCEPT_REMATCH') {
        const room = rooms.get(userRoomCode);
        if (room) {
          if (!room.rematchVotes) room.rematchVotes = new Set();
          room.rematchVotes.add(userRole);

          const senderName = userRole === 'A' ? room.teamA.name : room.teamB.name;

          if (room.rematchVotes.size === 1) {
            // إشعار الطرف الآخر بطلب الإعادة ليوافق أو يرفض
            broadcastToRoom(room, {
              type: 'REMATCH_REQUESTED',
              requesterRole: userRole,
              requesterName: senderName
            });
          } else if (room.rematchVotes.size >= 2) {
            // وافق الطرفان معاً! إعادة تصفير وبدء المزاد فوراً
            room.rematchVotes.clear();
            room.currentRoundIndex = 0;
            room.usedPlayerNames.clear();
            room.history = [];
            room.teamA.squad = [];
            room.teamB.squad = [];
            room.teamA.balance = room.startBudget;
            room.teamB.balance = room.startBudget;
            room.matchResult = null;
            room.status = 'AUCTION';

            broadcastToRoom(room, {
              type: 'REMATCH_STARTED',
              teamA: room.teamA,
              teamB: room.teamB
            });

            setTimeout(() => {
              startAuctionRound(room);
            }, 1000);
          }
        }
      }

      // 6.6. رفض طلب الإعادة
      else if (msg.type === 'DECLINE_REMATCH') {
        const room = rooms.get(userRoomCode);
        if (room) {
          if (room.rematchVotes) room.rematchVotes.clear();
          const declinerName = userRole === 'A' ? room.teamA.name : room.teamB.name;
          broadcastToRoom(room, {
            type: 'REMATCH_DECLINED',
            declinerName
          });
        }
      }

      // 7. رسالة دردشة سريعة / تفاعل
      else if (msg.type === 'CHAT_EMOJI') {
        const room = rooms.get(userRoomCode);
        if (room) {
          broadcastToRoom(room, {
            type: 'CHAT_EMOJI',
            sender: userRole === 'A' ? room.teamA.name : room.teamB.name,
            emoji: msg.emoji
          });
        }
      }

    } catch (e) {
      console.error('WS Message parsing error:', e);
    }
  });

  ws.on('close', () => {
    if (userRoomCode && rooms.has(userRoomCode)) {
      const room = rooms.get(userRoomCode);
      if (userRole === 'A') {
        broadcastToRoom(room, { type: 'PLAYER_DISCONNECTED', role: 'A', message: 'انقطع اتصال المضيف.' });
      } else if (userRole === 'B') {
        broadcastToRoom(room, { type: 'PLAYER_DISCONNECTED', role: 'B', message: 'انقطع اتصال اللاعب الثاني.' });
        room.guestWs = null;
      }
    }
  });
});

let currentPort = PORT;

function tryListen(p) {
  server.listen(p, '0.0.0.0', () => {
    const ip = getLocalNetworkIp();
    console.log('\n============================================================');
    console.log('  🏆 مزاد أساطير كرة القدم AI - شغال على الشبكة المحلية (Wi-Fi)');
    console.log('============================================================');
    console.log(`💻 من هذا الجهاز:                 http://localhost:${p}`);
    console.log(`📱 من أي موبايل على نفس الواي فاي:   http://${ip}:${p}`);
    console.log('============================================================\n');
  });
}

server.on('error', (e) => {
  if (e.code === 'EADDRINUSE') {
    console.warn(`Port ${currentPort} is in use, trying port ${currentPort + 1}...`);
    currentPort++;
    tryListen(currentPort);
  } else {
    console.error('Server listen error:', e);
  }
});

tryListen(currentPort);
