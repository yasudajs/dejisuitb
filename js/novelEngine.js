import { loadCSV } from './csvParser.js';
import { SpeechPlayer } from './speechPlayer.js?v=20261215-10';

const PRAISE_PHRASES = [
  {
    display: 'あっぱれ！',
    sub: '見事な対応です！',
    speech: 'あっぱれ！',
    audio: './data/public/sounds/appare.wav',
    audios: ['./data/public/sounds/appare.wav', './data/public/sounds/appare_saki.wav'],
  },
  {
    display: 'お見事！',
    sub: 'すばらしい判断です！',
    speech: 'お見事！',
    audio: './data/public/sounds/omigoto.wav',
    audios: ['./data/public/sounds/omigoto.wav', './data/public/sounds/omigoto_kohaku.wav'],
  },
  {
    display: 'ご名答！',
    sub: 'よく見抜きましたね！',
    speech: 'ご名答！',
    audio: './data/public/sounds/gomeitou.wav',
    audios: ['./data/public/sounds/gomeitou.wav', './data/public/sounds/gomeitou_saki.wav'],
  },
];

const SMS_PRAISE_PHRASES = [
  {
    display: 'あっぱれ！',
    speech: 'あっぱれ！',
    audio: './data/public/sounds/appare.wav',
    audios: ['./data/public/sounds/appare.wav', './data/public/sounds/appare_saki.wav'],
  },
  {
    display: 'お見事！',
    speech: 'お見事！',
    audio: './data/public/sounds/omigoto.wav',
    audios: ['./data/public/sounds/omigoto.wav', './data/public/sounds/omigoto_kohaku.wav'],
  },
  {
    display: 'ご名答！',
    speech: 'ご名答！',
    audio: './data/public/sounds/gomeitou.wav',
    audios: ['./data/public/sounds/gomeitou.wav', './data/public/sounds/gomeitou_saki.wav'],
  },
];

const TRAP_PHRASE = {
  display: '甘い！そこが罠じゃ！',
  sub: 'あわてず立ち止まって確認しましょう！',
  speech: '甘い！そこが罠じゃ！',
  audio: './data/public/sounds/amai.wav',
};

const PERFECT_CLEAR_AUDIO = {
  audio: './data/scenarios/01/perfect_clear.wav',
  speech:
    'あっぱれ！全問正解です！集めたリンゴがキラキラと黄金のリンゴに変化し、免許皆伝の巻物が授与されました！',
};

const PERFECT_CLEAR_AUDIO_EP5 = {
  audio: './data/scenarios/05/perfect_clear_ep5_9110.wav',
  speech:
    'あっぱれ！全問正解です！数字パーツがすべて揃い、警察相談専用電話、シャープ、きゅういちいちぜろが開通しました！シャープ、きゅういちいちぜろつながる、黄金の糸でんわが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP6 = {
  audio: './data/scenarios/06/perfect_clear_ep6.wav',
  speech:
    'あっぱれ！全問正解です！いつつの合言葉パーツがすべて揃い、黄金の合言葉キーと、家族の合言葉・ほっこり宝箱が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP7 = {
  audio: './data/scenarios/07/perfect_clear_ep7.wav',
  speech:
    'あっぱれ！全問正解です！いつつの見守りガードがすべて揃い、黄金のハートガードと、おしゃべり縁側の茶柱が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP8 = {
  audio: './data/scenarios/08/perfect_clear_ep8.wav',
  speech:
    'あっぱれ！全問正解です！５つの資産ガードがすべて揃い、黄金の資産防衛シールドと、まぼろしグラフ見抜きの黄金そろばんが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP2 = {
  audio: './data/scenarios/02/perfect_clear_ep2.wav',
  speech:
    'あっぱれ！全問正解です！５つの防衛パーツがすべて揃い、黄金のカード防衛シールドと、カードうらめんのまほう鏡が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP3 = {
  audio: './data/scenarios/03/perfect_clear_ep3.wav',
  speech:
    'あっぱれ！全問正解です！４つの公式確認スタンプがすべて揃い、黄金の公式確認印と、ほんもの市役所のまほう伝書バトが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP4 = {
  audio: './data/scenarios/04/perfect_clear_ep4.wav',
  speech:
    'あっぱれ！全問正解です！５つの安心回線パーツがすべて揃い、黄金の安心回線シールドと、とまらないスマホの虹色アンテナが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP9 = {
  audio: './data/scenarios/09/perfect_clear_ep9.wav',
  speech:
    'あっぱれ！全問正解です！５つのサポートガードがすべて揃い、黄金のサポートシールドと、しずかな森の魔法スイッチが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP10 = {
  audio: './data/scenarios/10/perfect_clear_ep10.wav',
  speech:
    'あっぱれ！全問正解です！５つのお買い物チェック印がすべて揃い、黄金の目利きルーペと、半額ワナ見抜きの黄金てんびんが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP11 = {
  audio: './data/scenarios/11/perfect_clear_ep11.wav',
  speech:
    'あっぱれ！全問正解です！５つの声確認ガードがすべて揃い、黄金のボイスガードと、ほんものの声ききわけ・黄金の貝がらが贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP12 = {
  audio: './data/scenarios/12/perfect_clear_ep12.wav',
  speech:
    'あっぱれ！全問正解です！５つの資産ガードがすべて揃い、黄金の資産防衛シールドと、うまい話を見抜く・黄金のまねき猫が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP13 = {
  audio: './data/scenarios/13/perfect_clear_ep13.wav',
  speech:
    'あっぱれ！全問正解です！５つのサポートガードがすべて揃い、黄金のサポートシールドと、遠隔ワナをシャットアウト・黄金のあんしん扉が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP14 = {
  audio: './data/scenarios/14/perfect_clear_ep14.wav',
  speech:
    'あっぱれ！全問正解です！５つの見守りガードがすべて揃い、黄金のハートガードと、海のむこうを見通す・黄金の望遠鏡が贈られました！',
};

const PERFECT_CLEAR_AUDIO_EP15 = {
  audio: './data/scenarios/15/perfect_clear_ep15.wav',
  speech:
    'あっぱれ！全問正解です！５つの防犯ガードがすべて揃い、黄金の暗証ガードと、暗証とカードを守る・黄金のあんしん金庫が贈られました！',
};

const DIAL_9110_PARTS = ['#', '9', '1', '1', '0'];
const SHOP_CHECK_STAMPS = ['価格', '表記', '支払', '会社', '相談'];
const CARD_SHIELD_PARTS = ['発信元', '急かし', 'URL', '裏面確認', '窓口電話'];
const GOV_GUARD_PARTS = ['海外番号', '急かし罠', '偽URL', '公式確認'];
const CARRIER_GUARD_PARTS = ['海外番号', '停止急かし', '偽URL', 'リンク拒否', '公式確認'];
const FAMILY_GUARD_PARTS = ['新アカウント', '親への口止め', '他人名義口座', '返信ストップ', '合言葉確認'];
const VOICE_GUARD_PARTS = ['番号確認', '急かし見破り', '口止め拒否', '別経路確認', '窓口相談'];
const INVEST_GUARD_PARTS = ['広告見破り', '特別枠拒否', '個人口座断', '送金中止', '窓口相談'];
const EP8_INVEST_GUARD_PARTS = ['偽アプリ見破り', '先払い拒絶', '個人口座断', '追加送金断', '窓口相談'];
const SUPPORT_GUARD_PARTS = ['警告見破り', '遠隔拒否', '電子マネー断', '通話遮断', '窓口相談'];
const EP9_SUPPORT_GUARD_PARTS = ['警告見破り', '音に動じず', '×・OK拒否', '画面終了', '再起動・相談'];
const ROMANCE_GUARD_PARTS = ['面識確認', '税関の罠', '送金拒否', '冷静判断', '窓口相談'];
const EP7_ROMANCE_GUARD_PARTS = ['面識なし', '海外トラブル', '送金と口止め', '冷静ストップ', '第三者相談'];
const PIN_GUARD_PARTS = ['発信元', 'カード死守', '暗証厳守', '通話遮断', '110確認'];

/**
 * Check whether an episode uses the Episode 1 apple collection mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isAppleEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '1';
}

/**
 * Check whether an episode uses the Episode 2 card-shield mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isCardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '2';
}

/**
 * Check whether an episode uses the Episode 3 official-confirmation stamp mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isGovGuardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '3';
}

/**
 * Check whether an episode uses the Episode 4 carrier-guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isCarrierGuardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '4';
}

/**
 * Check whether an episode uses the Episode 5 #9110 dial completion mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isDialEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '5';
}

/**
 * Check whether an episode uses the Episode 6 family-password-key mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isFamilyGuardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '6';
}

/**
 * Check whether an episode uses the Episode 10 fake-shop check-stamp mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isShopEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '10';
}

/**
 * Check whether an episode uses the Episode 11 voice-guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isVoiceGuardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '11';
}

/**
 * Check whether an episode uses the Episode 12 invest-guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isInvestGuardEpisode(episode) {
  const id = String(episode?.episode_id || '').trim();
  return id === '8' || id === '12';
}

/**
 * Check whether an episode uses the Episode 13 support-guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isSupportGuardEpisode(episode) {
  const id = String(episode?.episode_id || '').trim();
  return id === '9' || id === '13';
}

/**
 * Check whether an episode uses the Episode 14 romance-guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isRomanceGuardEpisode(episode) {
  const id = String(episode?.episode_id || '').trim();
  return id === '7' || id === '14';
}

/**
 * Check whether an episode uses the Episode 15 PIN guard mechanic.
 * @param {Record<string, string>|null|undefined} episode
 * @returns {boolean}
 */
export function isPinGuardEpisode(episode) {
  return String(episode?.episode_id || '').trim() === '15';
}

/**
 * Return the reward mechanic mode for an episode ('apple' | 'cardShield' | 'dial9110' | 'shop188' | 'voiceGuard' | 'investGuard' | 'supportGuard' | 'romanceGuard' | 'pinGuard' | 'none').
 * @param {Record<string, string>|null|undefined} episode
 * @returns {'apple'|'cardShield'|'dial9110'|'shop188'|'voiceGuard'|'investGuard'|'supportGuard'|'romanceGuard'|'pinGuard'|'none'}
 */
export function getEpisodeRewardMode(episode) {
  if (isAppleEpisode(episode)) return 'apple';
  if (isCardEpisode(episode)) return 'cardShield';
  if (isGovGuardEpisode(episode)) return 'govGuard';
  if (isCarrierGuardEpisode(episode)) return 'carrierGuard';
  if (isDialEpisode(episode)) return 'dial9110';
  if (isFamilyGuardEpisode(episode)) return 'familyGuard';
  if (isShopEpisode(episode)) return 'shop188';
  if (isVoiceGuardEpisode(episode)) return 'voiceGuard';
  if (isInvestGuardEpisode(episode)) return 'investGuard';
  if (isSupportGuardEpisode(episode)) return 'supportGuard';
  if (isRomanceGuardEpisode(episode)) return 'romanceGuard';
  if (isPinGuardEpisode(episode)) return 'pinGuard';
  return 'none';
}

/**
 * Compute total apples achievable on a perfect run (SMS clues + optimal choice count).
 * @param {Array<Record<string, string>>} scenes
 * @param {number} totalClues
 * @returns {number}
 */
export function computeEpisodeAppleGoal(scenes, totalClues) {
  if (!Array.isArray(scenes) || scenes.length === 0) {
    return Math.max(1, totalClues + 1);
  }

  const sceneMap = new Map();
  scenes.forEach((raw) => {
    const id = (raw.scene_id || '').trim();
    if (!id) return;
    sceneMap.set(id, {
      ...raw,
      scene_id: id,
      scene_type: (raw.scene_type || 'narration').trim(),
      next_scene_id: (raw.next_scene_id || '').trim(),
      choice1_next: (raw.choice1_next || '').trim(),
      choice2_next: (raw.choice2_next || '').trim(),
      choice3_next: (raw.choice3_next || '').trim(),
    });
  });

  const startId = (scenes[0].scene_id || '').trim();
  if (!startId || !sceneMap.has(startId)) {
    return Math.max(1, totalClues + 1);
  }

  function dfs(sceneId, visited) {
    if (!sceneId || visited.has(sceneId) || !sceneMap.has(sceneId)) {
      return { score: 0, choices: 0 };
    }
    const scene = sceneMap.get(sceneId);
    if (scene.scene_type === 'result') {
      return { score: 0, choices: 0 };
    }

    const nextVisited = new Set(visited);
    nextVisited.add(sceneId);

    if (scene.scene_type === 'choice') {
      let best = { score: -1, choices: 0 };
      for (let i = 1; i <= 3; i++) {
        const nextId = scene[`choice${i}_next`];
        if (!nextId) continue;
        const pts = Number.parseInt(scene[`choice${i}_score`] || '0', 10) || 0;
        const sub = dfs(nextId, nextVisited);
        const totalScore = pts + sub.score;
        const totalChoices = (pts > 0 ? 1 : 0) + sub.choices;
        if (totalScore > best.score) {
          best = { score: totalScore, choices: totalChoices };
        }
      }
      return best.score >= 0 ? best : { score: 0, choices: 0 };
    }

    if (scene.next_scene_id) {
      return dfs(scene.next_scene_id, nextVisited);
    }
    return { score: 0, choices: 0 };
  }

  const optimal = dfs(startId, new Set());
  return Math.max(1, totalClues + Math.max(1, optimal.choices));
}

/**
 * Create a gleaming Golden Apple inline SVG illustration.
 * @returns {SVGSVGElement}
 */
function createGoldenAppleSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'golden-apple-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');

  const bodyGrad = document.createElementNS(svgNS, 'radialGradient');
  bodyGrad.setAttribute('id', 'goldenAppleBodyGrad');
  bodyGrad.setAttribute('cx', '36%');
  bodyGrad.setAttribute('cy', '30%');
  bodyGrad.setAttribute('r', '70%');
  [
    ['0%', '#fffde4'],
    ['28%', '#fde047'],
    ['68%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    bodyGrad.appendChild(stop);
  });

  const leafGrad = document.createElementNS(svgNS, 'linearGradient');
  leafGrad.setAttribute('id', 'goldenAppleLeafGrad');
  leafGrad.setAttribute('x1', '0%');
  leafGrad.setAttribute('y1', '0%');
  leafGrad.setAttribute('x2', '100%');
  leafGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['55%', '#84cc16'],
    ['100%', '#15803d'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    leafGrad.appendChild(stop);
  });

  defs.appendChild(bodyGrad);
  defs.appendChild(leafGrad);
  svg.appendChild(defs);

  // Soft outer aura ring
  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '88');
  aura.setAttribute('r', '60');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.28)');
  svg.appendChild(aura);

  // Stem
  const stem = document.createElementNS(svgNS, 'path');
  stem.setAttribute('d', 'M80 42 C78 27, 83 18, 90 14');
  stem.setAttribute('fill', 'none');
  stem.setAttribute('stroke', '#78350f');
  stem.setAttribute('stroke-width', '7');
  stem.setAttribute('stroke-linecap', 'round');
  svg.appendChild(stem);

  // Leaf
  const leaf = document.createElementNS(svgNS, 'path');
  leaf.setAttribute('d', 'M82 34 C94 14, 118 16, 121 31 C108 42, 92 40, 82 34 Z');
  leaf.setAttribute('fill', 'url(#goldenAppleLeafGrad)');
  leaf.setAttribute('stroke', '#92400e');
  leaf.setAttribute('stroke-width', '2.5');
  svg.appendChild(leaf);

  // Apple body
  const body = document.createElementNS(svgNS, 'path');
  body.setAttribute(
    'd',
    'M80 45 C65 36, 35 42, 31 74 C27 108, 49 142, 68 142 C74 142, 77 139, 80 139 C83 139, 86 142, 92 142 C111 142, 133 108, 129 74 C125 42, 95 36, 80 45 Z'
  );
  body.setAttribute('fill', 'url(#goldenAppleBodyGrad)');
  body.setAttribute('stroke', '#92400e');
  body.setAttribute('stroke-width', '3.5');
  svg.appendChild(body);

  // Gloss highlight
  const highlight = document.createElementNS(svgNS, 'ellipse');
  highlight.setAttribute('cx', '57');
  highlight.setAttribute('cy', '71');
  highlight.setAttribute('rx', '11');
  highlight.setAttribute('ry', '20');
  highlight.setAttribute('transform', 'rotate(-20 57 71)');
  highlight.setAttribute('fill', 'rgba(255, 255, 255, 0.72)');
  svg.appendChild(highlight);

  const highlightDot = document.createElementNS(svgNS, 'circle');
  highlightDot.setAttribute('cx', '49');
  highlightDot.setAttribute('cy', '96');
  highlightDot.setAttribute('r', '4.5');
  highlightDot.setAttribute('fill', 'rgba(255, 255, 255, 0.65)');
  svg.appendChild(highlightDot);

  // Radiating sparkle stars
  const sparkles = [
    'M23 44 L26 52 L34 55 L26 58 L23 66 L20 58 L12 55 L20 52 Z',
    'M135 48 L137.5 54.5 L144 57 L137.5 59.5 L135 66 L132.5 59.5 L126 57 L132.5 54.5 Z',
    'M130 118 L132 123 L137 125 L132 127 L130 132 L128 127 L123 125 L128 123 Z',
  ];
  sparkles.forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.2');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming "#9110 Police Consultation Dial Connected" inline SVG emblem.
 * @returns {SVGSVGElement}
 */
function createDial9110ConnectedSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'dial-connected-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const shieldGrad = document.createElementNS(svgNS, 'linearGradient');
  shieldGrad.setAttribute('id', 'dialShieldGrad');
  shieldGrad.setAttribute('x1', '0%');
  shieldGrad.setAttribute('y1', '0%');
  shieldGrad.setAttribute('x2', '100%');
  shieldGrad.setAttribute('y2', '100%');
  [
    ['0%', '#60a5fa'],
    ['50%', '#2563eb'],
    ['100%', '#1e3a8a'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    shieldGrad.appendChild(stop);
  });
  defs.appendChild(shieldGrad);
  svg.appendChild(defs);

  // Outer glow ring
  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(59, 130, 246, 0.16)');
  svg.appendChild(aura);

  // Shield emblem
  const shield = document.createElementNS(svgNS, 'path');
  shield.setAttribute(
    'd',
    'M80 18 L130 34 V74 C130 107 108 131 80 144 C52 131 30 107 30 74 V34 Z'
  );
  shield.setAttribute('fill', 'url(#dialShieldGrad)');
  shield.setAttribute('stroke', '#f59e0b');
  shield.setAttribute('stroke-width', '4');
  svg.appendChild(shield);

  // Signal waves
  ['M93 52 Q103 52 103 62', 'M95 43 Q112 43 112 60'].forEach((d) => {
    const wave = document.createElementNS(svgNS, 'path');
    wave.setAttribute('d', d);
    wave.setAttribute('fill', 'none');
    wave.setAttribute('stroke', '#fde047');
    wave.setAttribute('stroke-width', '3.5');
    wave.setAttribute('stroke-linecap', 'round');
    svg.appendChild(wave);
  });

  // Phone handset
  const handset = document.createElementNS(svgNS, 'path');
  handset.setAttribute(
    'd',
    'M56 46 C53 46 50 49 50 53 C50 75 68 93 90 93 C94 93 97 90 97 87 V78 C97 75 95 73 92 72 L83 70 C80 69 78 71 76 73 L73 76 C68 73 64 69 61 64 L64 61 C66 59 68 57 67 54 L65 48 C64 47 61 46 56 46 Z'
  );
  handset.setAttribute('fill', '#ffffff');
  svg.appendChild(handset);

  // #9110 dial pill
  const pill = document.createElementNS(svgNS, 'rect');
  pill.setAttribute('x', '42');
  pill.setAttribute('y', '100');
  pill.setAttribute('width', '76');
  pill.setAttribute('height', '26');
  pill.setAttribute('rx', '13');
  pill.setAttribute('fill', '#ffffff');
  pill.setAttribute('stroke', '#f59e0b');
  pill.setAttribute('stroke-width', '2.5');
  svg.appendChild(pill);

  const label = document.createElementNS(svgNS, 'text');
  label.setAttribute('x', '80');
  label.setAttribute('y', '119');
  label.setAttribute('text-anchor', 'middle');
  label.setAttribute('font-size', '18');
  label.setAttribute('font-weight', '900');
  label.setAttribute('fill', '#1e3a8a');
  label.textContent = '#9110';
  svg.appendChild(label);

  // Sparkle stars
  [
    'M22 36 L24.5 42.5 L31 45 L24.5 47.5 L22 54 L19.5 47.5 L13 45 L19.5 42.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fde047');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Eye-for-Quality Loupe & Emerald Safety Shield SVG emblem (Ep 10).
 * @returns {SVGSVGElement}
 */
function createGoldenLoupeSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'shop-loupe-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const ringGrad = document.createElementNS(svgNS, 'linearGradient');
  ringGrad.setAttribute('id', 'shopGoldGrad');
  ringGrad.setAttribute('x1', '0%');
  ringGrad.setAttribute('y1', '0%');
  ringGrad.setAttribute('x2', '100%');
  ringGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    ringGrad.appendChild(stop);
  });

  const shieldGrad = document.createElementNS(svgNS, 'linearGradient');
  shieldGrad.setAttribute('id', 'shopShieldGrad');
  shieldGrad.setAttribute('x1', '0%');
  shieldGrad.setAttribute('y1', '0%');
  shieldGrad.setAttribute('x2', '100%');
  shieldGrad.setAttribute('y2', '100%');
  [
    ['0%', '#34d399'],
    ['60%', '#059669'],
    ['100%', '#065f46'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    shieldGrad.appendChild(stop);
  });

  defs.appendChild(ringGrad);
  defs.appendChild(shieldGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '74');
  aura.setAttribute('cy', '72');
  aura.setAttribute('r', '56');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.25)');
  svg.appendChild(aura);

  // Loupe handle
  const handle = document.createElementNS(svgNS, 'line');
  handle.setAttribute('x1', '103');
  handle.setAttribute('y1', '101');
  handle.setAttribute('x2', '138');
  handle.setAttribute('y2', '136');
  handle.setAttribute('stroke', '#92400e');
  handle.setAttribute('stroke-width', '14');
  handle.setAttribute('stroke-linecap', 'round');
  svg.appendChild(handle);

  const handleHi = document.createElementNS(svgNS, 'line');
  handleHi.setAttribute('x1', '103');
  handleHi.setAttribute('y1', '101');
  handleHi.setAttribute('x2', '138');
  handleHi.setAttribute('y2', '136');
  handleHi.setAttribute('stroke', 'url(#shopGoldGrad)');
  handleHi.setAttribute('stroke-width', '9');
  handleHi.setAttribute('stroke-linecap', 'round');
  svg.appendChild(handleHi);

  // Loupe golden rim & lens
  const rim = document.createElementNS(svgNS, 'circle');
  rim.setAttribute('cx', '72');
  rim.setAttribute('cy', '70');
  rim.setAttribute('r', '44');
  rim.setAttribute('fill', '#ecfdf5');
  rim.setAttribute('stroke', 'url(#shopGoldGrad)');
  rim.setAttribute('stroke-width', '10');
  svg.appendChild(rim);

  // Inner safety shield + checkmark
  const shield = document.createElementNS(svgNS, 'path');
  shield.setAttribute(
    'd',
    'M72 42 L95 50 V69 C95 84 85 95 72 101 C59 95 49 84 49 69 V50 Z'
  );
  shield.setAttribute('fill', 'url(#shopShieldGrad)');
  shield.setAttribute('stroke', '#d97706');
  shield.setAttribute('stroke-width', '2.5');
  svg.appendChild(shield);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M61 70 L69 78 L84 61');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  // Sparkle stars
  [
    'M22 30 L24.5 36.5 L31 39 L24.5 41.5 L22 48 L19.5 41.5 L13 39 L19.5 36.5 Z',
    'M132 30 L134.5 36.5 L141 39 L134.5 41.5 L132 48 L129.5 41.5 L123 39 L129.5 36.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Card Defense Shield SVG emblem (Ep 2).
 * @returns {SVGSVGElement}
 */
function createGoldenCardShieldSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'card-shield-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const shieldGrad = document.createElementNS(svgNS, 'linearGradient');
  shieldGrad.setAttribute('id', 'cardShieldGrad');
  shieldGrad.setAttribute('x1', '0%');
  shieldGrad.setAttribute('y1', '0%');
  shieldGrad.setAttribute('x2', '100%');
  shieldGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['48%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    shieldGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'cardInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#4f46e5'],
    ['60%', '#1d4ed8'],
    ['100%', '#1e3a8a'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  defs.appendChild(shieldGrad);
  defs.appendChild(innerGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.24)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#cardShieldGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#cardInnerGrad)');
  innerShield.setAttribute('stroke', '#fef08a');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Credit card silhouette
  const cardRect = document.createElementNS(svgNS, 'rect');
  cardRect.setAttribute('x', '50');
  cardRect.setAttribute('y', '58');
  cardRect.setAttribute('width', '60');
  cardRect.setAttribute('height', '40');
  cardRect.setAttribute('rx', '6');
  cardRect.setAttribute('fill', '#ffffff');
  cardRect.setAttribute('stroke', '#f59e0b');
  cardRect.setAttribute('stroke-width', '2.5');
  svg.appendChild(cardRect);

  const stripe = document.createElementNS(svgNS, 'rect');
  stripe.setAttribute('x', '50');
  stripe.setAttribute('y', '66');
  stripe.setAttribute('width', '60');
  stripe.setAttribute('height', '9');
  stripe.setAttribute('fill', '#1e293b');
  svg.appendChild(stripe);

  // Green checkmark badge on card
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', '98');
  badge.setAttribute('cy', '92');
  badge.setAttribute('r', '14');
  badge.setAttribute('fill', '#16a34a');
  badge.setAttribute('stroke', '#ffffff');
  badge.setAttribute('stroke-width', '2.5');
  svg.appendChild(badge);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M91 92 L96 97 L105 87');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '3.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create the Episode 3 Golden Official Confirmation Seal SVG emblem.
 * @returns {SVGSVGElement}
 */
function createGoldenGovGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'gov-shield-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'govSealGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'govInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#14b8a6'],
    ['55%', '#0f766e'],
    ['100%', '#115e59'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '68');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.25)');
  svg.appendChild(aura);

  const outerSeal = document.createElementNS(svgNS, 'circle');
  outerSeal.setAttribute('cx', '80');
  outerSeal.setAttribute('cy', '80');
  outerSeal.setAttribute('r', '58');
  outerSeal.setAttribute('fill', 'url(#govSealGrad)');
  outerSeal.setAttribute('stroke', '#78350f');
  outerSeal.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerSeal);

  const innerSeal = document.createElementNS(svgNS, 'circle');
  innerSeal.setAttribute('cx', '80');
  innerSeal.setAttribute('cy', '80');
  innerSeal.setAttribute('r', '46');
  innerSeal.setAttribute('fill', 'url(#govInnerGrad)');
  innerSeal.setAttribute('stroke', '#fef08a');
  innerSeal.setAttribute('stroke-width', '2.5');
  svg.appendChild(innerSeal);

  // City hall roof & columns silhouette
  const roof = document.createElementNS(svgNS, 'path');
  roof.setAttribute('d', 'M52 68 L80 50 L108 68 Z');
  roof.setAttribute('fill', '#fef08a');
  svg.appendChild(roof);

  const baseBar = document.createElementNS(svgNS, 'rect');
  baseBar.setAttribute('x', '52');
  baseBar.setAttribute('y', '96');
  baseBar.setAttribute('width', '56');
  baseBar.setAttribute('height', '7');
  baseBar.setAttribute('rx', '2');
  baseBar.setAttribute('fill', '#fef08a');
  svg.appendChild(baseBar);

  [58, 70, 84, 96].forEach((x) => {
    const col = document.createElementNS(svgNS, 'rect');
    col.setAttribute('x', String(x));
    col.setAttribute('y', '70');
    col.setAttribute('width', '6');
    col.setAttribute('height', '24');
    col.setAttribute('rx', '1');
    col.setAttribute('fill', '#ffffff');
    svg.appendChild(col);
  });

  // Verification checkmark badge
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', '106');
  badge.setAttribute('cy', '104');
  badge.setAttribute('r', '14');
  badge.setAttribute('fill', '#16a34a');
  badge.setAttribute('stroke', '#ffffff');
  badge.setAttribute('stroke-width', '2.5');
  svg.appendChild(badge);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M99 104 L104 109 L113 99');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '3.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create the Episode 6 Golden Family Password Key & Bond Shield SVG emblem.
 * @returns {SVGSVGElement}
 */
function createGoldenFamilyGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'family-shield-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'familyGoldGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'familyEmeraldGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#34d399'],
    ['55%', '#059669'],
    ['100%', '#065f46'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(16, 185, 129, 0.22)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#familyGoldGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#familyEmeraldGrad)');
  innerShield.setAttribute('stroke', '#fef08a');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Golden Key emblem inside the shield
  const keyRing = document.createElementNS(svgNS, 'circle');
  keyRing.setAttribute('cx', '64');
  keyRing.setAttribute('cy', '70');
  keyRing.setAttribute('r', '16');
  keyRing.setAttribute('fill', 'url(#familyGoldGrad)');
  keyRing.setAttribute('stroke', '#78350f');
  keyRing.setAttribute('stroke-width', '2.5');
  svg.appendChild(keyRing);

  const keyHole = document.createElementNS(svgNS, 'circle');
  keyHole.setAttribute('cx', '64');
  keyHole.setAttribute('cy', '70');
  keyHole.setAttribute('r', '6');
  keyHole.setAttribute('fill', '#065f46');
  svg.appendChild(keyHole);

  const keyShaft = document.createElementNS(svgNS, 'path');
  keyShaft.setAttribute('d', 'M78 66 H112 V74 H104 V82 H97 V74 H90 V80 H83 V74 H78 Z');
  keyShaft.setAttribute('fill', 'url(#familyGoldGrad)');
  keyShaft.setAttribute('stroke', '#78350f');
  keyShaft.setAttribute('stroke-width', '2');
  keyShaft.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(keyShaft);

  // Checkmark badge
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', '104');
  badge.setAttribute('cy', '104');
  badge.setAttribute('r', '14');
  badge.setAttribute('fill', '#16a34a');
  badge.setAttribute('stroke', '#ffffff');
  badge.setAttribute('stroke-width', '2.5');
  svg.appendChild(badge);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M97 104 L102 109 L111 99');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '3.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create the Episode 4 Golden Carrier Safe-Line Shield SVG emblem.
 * @returns {SVGSVGElement}
 */
function createGoldenCarrierGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'carrier-shield-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'carrierShieldGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'carrierInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#38bdf8'],
    ['55%', '#0284c7'],
    ['100%', '#075985'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(56, 189, 248, 0.22)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#carrierShieldGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#carrierInnerGrad)');
  innerShield.setAttribute('stroke', '#fef08a');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // 5 rising full-strength smartphone signal bars
  [
    [52, 86, 14],
    [62, 79, 21],
    [72, 72, 28],
    [82, 65, 35],
    [92, 58, 42],
  ].forEach(([x, y, h]) => {
    const bar = document.createElementNS(svgNS, 'rect');
    bar.setAttribute('x', String(x));
    bar.setAttribute('y', String(y));
    bar.setAttribute('width', '7');
    bar.setAttribute('height', String(h));
    bar.setAttribute('rx', '2');
    bar.setAttribute('fill', '#fef08a');
    svg.appendChild(bar);
  });

  // Green checkmark badge
  const badge = document.createElementNS(svgNS, 'circle');
  badge.setAttribute('cx', '106');
  badge.setAttribute('cy', '104');
  badge.setAttribute('r', '14');
  badge.setAttribute('fill', '#16a34a');
  badge.setAttribute('stroke', '#ffffff');
  badge.setAttribute('stroke-width', '2.5');
  svg.appendChild(badge);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M99 104 L104 109 L113 99');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '3.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden PIN Guard (Padlock + Cash Card Shield) inline SVG illustration.
 * @returns {SVGSVGElement}
 */
function createGoldenPinGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'pin-guard-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'pinOuterGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'pinInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#312e81'],
    ['55%', '#1e40af'],
    ['100%', '#172554'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.24)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#pinOuterGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#pinInnerGrad)');
  innerShield.setAttribute('stroke', '#fef08a');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Padlock shackle
  const shackle = document.createElementNS(svgNS, 'path');
  shackle.setAttribute('d', 'M62 66 V54 C62 43 70 36 80 36 C90 36 98 43 98 54 V66');
  shackle.setAttribute('fill', 'none');
  shackle.setAttribute('stroke', '#fde047');
  shackle.setAttribute('stroke-width', '7');
  shackle.setAttribute('stroke-linecap', 'round');
  svg.appendChild(shackle);

  // Padlock body
  const lockBody = document.createElementNS(svgNS, 'rect');
  lockBody.setAttribute('x', '52');
  lockBody.setAttribute('y', '64');
  lockBody.setAttribute('width', '56');
  lockBody.setAttribute('height', '44');
  lockBody.setAttribute('rx', '8');
  lockBody.setAttribute('fill', 'url(#pinOuterGrad)');
  lockBody.setAttribute('stroke', '#ffffff');
  lockBody.setAttribute('stroke-width', '2.5');
  svg.appendChild(lockBody);

  // Keyhole
  const keyCircle = document.createElementNS(svgNS, 'circle');
  keyCircle.setAttribute('cx', '80');
  keyCircle.setAttribute('cy', '81');
  keyCircle.setAttribute('r', '5.5');
  keyCircle.setAttribute('fill', '#1e3a8a');
  svg.appendChild(keyCircle);

  const keySlot = document.createElementNS(svgNS, 'path');
  keySlot.setAttribute('d', 'M77.5 84 L82.5 84 L84 96 L76 96 Z');
  keySlot.setAttribute('fill', '#1e3a8a');
  svg.appendChild(keySlot);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Voice Guard (Shield + Soundwave Emblem + Checkmark) inline SVG illustration (Ep 11).
 * @returns {SVGSVGElement}
 */
function createGoldenVoiceGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'voice-guard-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'voiceOuterGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'voiceInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#f0fdfa'],
    ['55%', '#ccfbf1'],
    ['100%', '#99f6e4'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  const emblemGrad = document.createElementNS(svgNS, 'linearGradient');
  emblemGrad.setAttribute('id', 'voiceEmblemGrad');
  emblemGrad.setAttribute('x1', '0%');
  emblemGrad.setAttribute('y1', '0%');
  emblemGrad.setAttribute('x2', '100%');
  emblemGrad.setAttribute('y2', '100%');
  [
    ['0%', '#14b8a6'],
    ['55%', '#0d9488'],
    ['100%', '#0f766e'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    emblemGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  defs.appendChild(emblemGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(20, 184, 166, 0.22)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#voiceOuterGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#voiceInnerGrad)');
  innerShield.setAttribute('stroke', '#f59e0b');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Voice verification circle inside shield
  const voiceCircle = document.createElementNS(svgNS, 'circle');
  voiceCircle.setAttribute('cx', '80');
  voiceCircle.setAttribute('cy', '78');
  voiceCircle.setAttribute('r', '26');
  voiceCircle.setAttribute('fill', 'url(#voiceEmblemGrad)');
  voiceCircle.setAttribute('stroke', '#115e59');
  voiceCircle.setAttribute('stroke-width', '2.5');
  svg.appendChild(voiceCircle);

  // Soundwave bars + checkmark
  [
    { x: 64, y1: 72, y2: 84 },
    { x: 71, y1: 66, y2: 90 },
  ].forEach(({ x, y1, y2 }) => {
    const bar = document.createElementNS(svgNS, 'line');
    bar.setAttribute('x1', String(x));
    bar.setAttribute('y1', String(y1));
    bar.setAttribute('x2', String(x));
    bar.setAttribute('y2', String(y2));
    bar.setAttribute('stroke', '#ffffff');
    bar.setAttribute('stroke-width', '3.6');
    bar.setAttribute('stroke-linecap', 'round');
    svg.appendChild(bar);
  });

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M78 80 L84 87 L96 71');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#fef08a');
  check.setAttribute('stroke-width', '4.4');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Invest Shield (Shield + Vault Emblem + Checkmark) inline SVG illustration (Ep 12).
 * @returns {SVGSVGElement}
 */
function createGoldenInvestGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'invest-guard-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'investOuterGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'investInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#eef2ff'],
    ['55%', '#e0e7ff'],
    ['100%', '#c7d2fe'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  const vaultGrad = document.createElementNS(svgNS, 'linearGradient');
  vaultGrad.setAttribute('id', 'investVaultGrad');
  vaultGrad.setAttribute('x1', '0%');
  vaultGrad.setAttribute('y1', '0%');
  vaultGrad.setAttribute('x2', '100%');
  vaultGrad.setAttribute('y2', '100%');
  [
    ['0%', '#6366f1'],
    ['55%', '#4f46e5'],
    ['100%', '#3730a3'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    vaultGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  defs.appendChild(vaultGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(99, 102, 241, 0.22)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#investOuterGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#investInnerGrad)');
  innerShield.setAttribute('stroke', '#f59e0b');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Asset vault / seal inside shield
  const vaultCircle = document.createElementNS(svgNS, 'circle');
  vaultCircle.setAttribute('cx', '80');
  vaultCircle.setAttribute('cy', '78');
  vaultCircle.setAttribute('r', '26');
  vaultCircle.setAttribute('fill', 'url(#investVaultGrad)');
  vaultCircle.setAttribute('stroke', '#312e81');
  vaultCircle.setAttribute('stroke-width', '2.5');
  svg.appendChild(vaultCircle);

  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M68 79 L77 88 L93 69');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '4.8');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Support Shield (Shield + PC Monitor + Checkmark) inline SVG illustration (Ep 13).
 * @returns {SVGSVGElement}
 */
function createGoldenSupportGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'support-guard-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'supportOuterGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'supportInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#f0fdfa'],
    ['55%', '#ccfbf1'],
    ['100%', '#99f6e4'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  const screenGrad = document.createElementNS(svgNS, 'linearGradient');
  screenGrad.setAttribute('id', 'supportScreenGrad');
  screenGrad.setAttribute('x1', '0%');
  screenGrad.setAttribute('y1', '0%');
  screenGrad.setAttribute('x2', '100%');
  screenGrad.setAttribute('y2', '100%');
  [
    ['0%', '#14b8a6'],
    ['55%', '#0f766e'],
    ['100%', '#115e59'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    screenGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  defs.appendChild(screenGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(45, 212, 191, 0.22)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#supportOuterGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#supportInnerGrad)');
  innerShield.setAttribute('stroke', '#f59e0b');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // PC monitor inside shield
  const monitor = document.createElementNS(svgNS, 'rect');
  monitor.setAttribute('x', '50');
  monitor.setAttribute('y', '52');
  monitor.setAttribute('width', '60');
  monitor.setAttribute('height', '42');
  monitor.setAttribute('rx', '6');
  monitor.setAttribute('fill', 'url(#supportScreenGrad)');
  monitor.setAttribute('stroke', '#0f766e');
  monitor.setAttribute('stroke-width', '2.5');
  svg.appendChild(monitor);

  const standNeck = document.createElementNS(svgNS, 'rect');
  standNeck.setAttribute('x', '75');
  standNeck.setAttribute('y', '94');
  standNeck.setAttribute('width', '10');
  standNeck.setAttribute('height', '8');
  standNeck.setAttribute('fill', '#0f766e');
  svg.appendChild(standNeck);

  const standBase = document.createElementNS(svgNS, 'rect');
  standBase.setAttribute('x', '64');
  standBase.setAttribute('y', '102');
  standBase.setAttribute('width', '32');
  standBase.setAttribute('height', '5');
  standBase.setAttribute('rx', '2.5');
  standBase.setAttribute('fill', '#0f766e');
  svg.appendChild(standBase);

  // White checkmark inside monitor
  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M67 74 L76 83 L94 64');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '4.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Create a gleaming Golden Heart Guard (Shield + Rose Heart + Checkmark) inline SVG illustration (Ep 14).
 * @returns {SVGSVGElement}
 */
function createGoldenHeartGuardSvg() {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 160 160');
  svg.setAttribute('class', 'romance-guard-svg');
  svg.setAttribute('aria-hidden', 'true');

  const defs = document.createElementNS(svgNS, 'defs');
  const outerGrad = document.createElementNS(svgNS, 'linearGradient');
  outerGrad.setAttribute('id', 'romanceOuterGrad');
  outerGrad.setAttribute('x1', '0%');
  outerGrad.setAttribute('y1', '0%');
  outerGrad.setAttribute('x2', '100%');
  outerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fef08a'],
    ['50%', '#f59e0b'],
    ['100%', '#b45309'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    outerGrad.appendChild(stop);
  });

  const innerGrad = document.createElementNS(svgNS, 'linearGradient');
  innerGrad.setAttribute('id', 'romanceInnerGrad');
  innerGrad.setAttribute('x1', '0%');
  innerGrad.setAttribute('y1', '0%');
  innerGrad.setAttribute('x2', '100%');
  innerGrad.setAttribute('y2', '100%');
  [
    ['0%', '#fdf2f8'],
    ['55%', '#fce7f3'],
    ['100%', '#fbcfe8'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    innerGrad.appendChild(stop);
  });

  const heartGrad = document.createElementNS(svgNS, 'linearGradient');
  heartGrad.setAttribute('id', 'romanceHeartGrad');
  heartGrad.setAttribute('x1', '0%');
  heartGrad.setAttribute('y1', '0%');
  heartGrad.setAttribute('x2', '100%');
  heartGrad.setAttribute('y2', '100%');
  [
    ['0%', '#f43f5e'],
    ['55%', '#db2777'],
    ['100%', '#9d174d'],
  ].forEach(([offset, color]) => {
    const stop = document.createElementNS(svgNS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', color);
    heartGrad.appendChild(stop);
  });

  defs.appendChild(outerGrad);
  defs.appendChild(innerGrad);
  defs.appendChild(heartGrad);
  svg.appendChild(defs);

  const aura = document.createElementNS(svgNS, 'circle');
  aura.setAttribute('cx', '80');
  aura.setAttribute('cy', '80');
  aura.setAttribute('r', '66');
  aura.setAttribute('fill', 'rgba(253, 224, 71, 0.24)');
  svg.appendChild(aura);

  const outerShield = document.createElementNS(svgNS, 'path');
  outerShield.setAttribute(
    'd',
    'M80 16 L132 33 V74 C132 108 109 133 80 146 C51 133 28 108 28 74 V33 Z'
  );
  outerShield.setAttribute('fill', 'url(#romanceOuterGrad)');
  outerShield.setAttribute('stroke', '#78350f');
  outerShield.setAttribute('stroke-width', '3.5');
  svg.appendChild(outerShield);

  const innerShield = document.createElementNS(svgNS, 'path');
  innerShield.setAttribute(
    'd',
    'M80 26 L122 40 V74 C122 102 103 123 80 135 C57 123 38 102 38 74 V40 Z'
  );
  innerShield.setAttribute('fill', 'url(#romanceInnerGrad)');
  innerShield.setAttribute('stroke', '#f59e0b');
  innerShield.setAttribute('stroke-width', '2');
  svg.appendChild(innerShield);

  // Heart inside shield
  const heart = document.createElementNS(svgNS, 'path');
  heart.setAttribute(
    'd',
    'M80 112 C80 112 50 93 50 69 C50 58 58 51 67 51 C73 51 77 54 80 59 C83 54 87 51 93 51 C102 51 110 58 110 69 C110 93 80 112 80 112 Z'
  );
  heart.setAttribute('fill', 'url(#romanceHeartGrad)');
  heart.setAttribute('stroke', '#ffffff');
  heart.setAttribute('stroke-width', '2.5');
  svg.appendChild(heart);

  // White checkmark inside heart
  const check = document.createElementNS(svgNS, 'path');
  check.setAttribute('d', 'M68 76 L76 84 L93 67');
  check.setAttribute('fill', 'none');
  check.setAttribute('stroke', '#ffffff');
  check.setAttribute('stroke-width', '4.5');
  check.setAttribute('stroke-linecap', 'round');
  check.setAttribute('stroke-linejoin', 'round');
  svg.appendChild(check);

  [
    'M22 34 L24.5 40.5 L31 43 L24.5 45.5 L22 52 L19.5 45.5 L13 43 L19.5 40.5 Z',
    'M138 34 L140.5 40.5 L147 43 L140.5 45.5 L138 52 L135.5 45.5 L129 43 L135.5 40.5 Z',
  ].forEach((d) => {
    const star = document.createElementNS(svgNS, 'path');
    star.setAttribute('d', d);
    star.setAttribute('fill', '#fef08a');
    star.setAttribute('stroke', '#b45309');
    star.setAttribute('stroke-width', '1.1');
    svg.appendChild(star);
  });

  return svg;
}

/**
 * Parse [[visible text|explanation]] tokens into ordered segments.
 * @param {string} rawText
 * @param {number} startIndex
 * @returns {{ segments: Array<{type: 'text'|'clue', text: string, explanation?: string, clueId?: number}>, nextIndex: number }}
 */
export function parseClueTokens(rawText, startIndex = 0) {
  const text = rawText || '';
  const regex = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  const segments = [];
  let lastPos = 0;
  let clueIndex = startIndex;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastPos) {
      segments.push({
        type: 'text',
        text: text.slice(lastPos, match.index),
      });
    }
    segments.push({
      type: 'clue',
      text: match[1],
      explanation: match[2],
      clueId: clueIndex,
    });
    clueIndex += 1;
    lastPos = regex.lastIndex;
  }

  if (lastPos < text.length) {
    segments.push({
      type: 'text',
      text: text.slice(lastPos),
    });
  }

  return { segments, nextIndex: clueIndex };
}

/**
 * Compute the maximum achievable actionScore from the starting scene to any result scene.
 * Uses cycle-safe DFS so contributors editing scenario CSVs do not break calculation.
 * @param {Array<Record<string, string>>} scenes
 * @returns {number}
 */
export function computeMaxActionScore(scenes) {
  if (!Array.isArray(scenes) || scenes.length === 0) return 0;

  const sceneMap = new Map();
  scenes.forEach((raw) => {
    const id = (raw.scene_id || '').trim();
    if (!id) return;
    sceneMap.set(id, {
      ...raw,
      scene_id: id,
      scene_type: (raw.scene_type || 'narration').trim(),
      next_scene_id: (raw.next_scene_id || '').trim(),
      choice1_next: (raw.choice1_next || '').trim(),
      choice2_next: (raw.choice2_next || '').trim(),
      choice3_next: (raw.choice3_next || '').trim(),
    });
  });

  const startId = (scenes[0].scene_id || '').trim();
  if (!startId || !sceneMap.has(startId)) return 0;

  function dfs(sceneId, visited) {
    if (!sceneId || visited.has(sceneId) || !sceneMap.has(sceneId)) {
      return 0;
    }
    const scene = sceneMap.get(sceneId);
    if (scene.scene_type === 'result') {
      return 0;
    }

    const nextVisited = new Set(visited);
    nextVisited.add(sceneId);

    if (scene.scene_type === 'choice') {
      let best = 0;
      let hasChoice = false;
      for (let i = 1; i <= 3; i++) {
        const nextId = scene[`choice${i}_next`];
        if (!nextId) continue;
        hasChoice = true;
        const score = Number.parseInt(scene[`choice${i}_score`] || '0', 10) || 0;
        const branchTotal = score + dfs(nextId, nextVisited);
        if (branchTotal > best) {
          best = branchTotal;
        }
      }
      return hasChoice ? best : 0;
    }

    if (scene.next_scene_id) {
      return dfs(scene.next_scene_id, nextVisited);
    }
    return 0;
  }

  return dfs(startId, new Set());
}

/**
 * Compute the maximum remaining steps from startSceneId to a result scene.
 * Uses cycle-safe DFS so branching routes always reach 100% on completion.
 * @param {Map<string, Record<string, string>>} sceneMap
 * @param {string} startSceneId
 * @returns {number}
 */
export function computeMaxRemainingSteps(sceneMap, startSceneId) {
  if (!sceneMap || !startSceneId || !sceneMap.has(startSceneId)) return 0;

  function dfs(sceneId, visited) {
    if (!sceneId || visited.has(sceneId) || !sceneMap.has(sceneId)) {
      return 0;
    }
    const scene = sceneMap.get(sceneId);
    if (scene.scene_type === 'result') {
      return 0;
    }

    const nextVisited = new Set(visited);
    nextVisited.add(sceneId);

    if (scene.scene_type === 'choice') {
      let maxRemaining = 0;
      for (let i = 1; i <= 3; i++) {
        const nextId = scene[`choice${i}_next`];
        if (!nextId || nextVisited.has(nextId) || !sceneMap.has(nextId)) continue;
        const branchSteps = 1 + dfs(nextId, nextVisited);
        if (branchSteps > maxRemaining) {
          maxRemaining = branchSteps;
        }
      }
      return maxRemaining;
    }

    if (
      scene.next_scene_id &&
      !nextVisited.has(scene.next_scene_id) &&
      sceneMap.has(scene.next_scene_id)
    ) {
      return 1 + dfs(scene.next_scene_id, nextVisited);
    }
    return 0;
  }

  return dfs(startSceneId, new Set());
}

/**
 * Evaluate result level ('good' | 'caution' | 'bad' | 'neutral') from actionScore / maxActionScore.
 * @param {number} actionScore
 * @param {number} maxActionScore
 * @returns {{ level: 'good'|'caution'|'bad'|'neutral', badge: string, summary: string }}
 */
export function evaluateResultLevel(actionScore, maxActionScore) {
  if (!maxActionScore || maxActionScore <= 0) {
    return {
      level: 'neutral',
      badge: '📖 確認おわり',
      summary:
        'ダミー画面のプレビューが完了しました。本編が完成すると安全行動スコアに応じた良い・危険の判定もここに表示されます。',
    };
  }

  const ratio = actionScore / maxActionScore;
  if (ratio >= 0.75) {
    return {
      level: 'good',
      badge: '✅ 良い結果：安全な行動ができました！',
      summary:
        'すばらしい判断です！怪しい連絡に慌てず、被害を防ぐ安全な行動がしっかり選べています。',
    };
  }
  if (ratio >= 0.35) {
    return {
      level: 'caution',
      badge: '⚠️ もう一歩：途中で危険に気づけました',
      summary:
        '途中まではヒヤッとしましたが、大事なところで立ち止まれました。次は最初のメッセージの時点で見抜いてみましょう！',
    };
  }
  return {
    level: 'bad',
    badge: '🚨 危険な結果：本番なら被害にあっていた行動です',
    summary:
      '偽サイトへ大切な情報を入力してしまうと、お金や個人情報を盗まれる大変危険な行動でした。どこで引き返せたか、下のポイントを一緒に確認しましょう！',
  };
}

/**
 * Evaluate clue discovery level ('good' | 'caution' | 'bad' | 'neutral').
 * 0 -> red (bad), partial -> yellow (caution), all -> green (good).
 * @param {number} discoveredCount
 * @param {number} totalClues
 * @returns {{ level: 'good'|'caution'|'bad'|'neutral', note: string }}
 */
export function evaluateClueLevel(discoveredCount, totalClues) {
  if (!totalClues || totalClues <= 0) {
    return { level: 'neutral', note: '' };
  }
  if (discoveredCount <= 0) {
    return { level: 'bad', note: '怪しい点を見逃してしまいました' };
  }
  if (discoveredCount >= totalClues) {
    return { level: 'good', note: 'すべて見つけられました！' };
  }
  return { level: 'caution', note: '一部見つけられました（あと少し！）' };
}

/**
 * Resolve a scene's image field relative to the episode's scenario folder.
 * @param {string} scenarioDir
 * @param {string} imageField
 * @returns {string}
 */
export function resolveSceneImage(scenarioDir, imageField) {
  const raw = (imageField || '').trim();
  if (!raw) return '';
  if (/^(https?:\/\/|\/|\.\/|data:)/i.test(raw)) {
    return raw;
  }
  const base = scenarioDir.endsWith('/') ? scenarioDir : `${scenarioDir}/`;
  return `${base}${raw}`;
}

/**
 * Create a responsive scene illustration figure that hides cleanly if missing.
 * @param {string} imageUrl
 * @param {string} altText
 * @returns {HTMLElement}
 */
function createSceneImageFigure(imageUrl, altText) {
  const figure = el('figure', 'novel-scene-figure');
  const img = document.createElement('img');
  img.className = 'novel-scene-img';
  img.src = imageUrl;
  img.alt = altText || '場面のイラスト';
  img.addEventListener('error', () => {
    figure.hidden = true;
  });
  figure.appendChild(img);
  return figure;
}

/**
 * Helper to create a DOM element safely with textContent and classes.
 */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== '') node.textContent = text;
  return node;
}

/**
 * Sound Novel Engine for Pillar 1 (疑似体験ゲーム).
 */
export class NovelEngine {
  /**
   * @param {HTMLElement} container
   * @param {{ onNavigateEpisodes: () => void, onNavigateDb: () => void, onEpisodeComplete?: (summary: { episodeId: string, cleared: boolean, apples: number, appleGoal: number, isAppleMode: boolean, perfect: boolean, resultLevel: 'good'|'caution'|'bad'|'neutral' }) => void }} callbacks
   */
  constructor(container, callbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.state = null;
    this.speechPlayer = new SpeechPlayer();
    this._effectTimers = [];
    this._lastPraiseIdx = -1;
    this._smsPraiseCursor = 0;
  }

  /**
   * Clear any pending animation or transition timers.
   */
  clearEffectTimers() {
    if (Array.isArray(this._effectTimers)) {
      this._effectTimers.forEach((timerId) => clearTimeout(timerId));
    }
    this._effectTimers = [];
  }

  /**
   * Pick a phrase entry randomly without immediately repeating the previous phrase.
   * @param {Array<{display: string, sub: string, speech: string}>} list
   * @param {'_lastPraiseIdx'|'_lastTrapIdx'} lastKey
   */
  _pickPhrase(list, lastKey) {
    if (!list.length) return { display: '', sub: '', speech: '' };
    let idx = Math.floor(Math.random() * list.length);
    if (list.length > 1 && idx === this[lastKey]) {
      idx = (idx + 1) % list.length;
    }
    this[lastKey] = idx;
    return list[idx];
  }

  /**
   * Pick an audio URL for a praise/trap entry, alternating between voices when multiple exist.
   * @param {{ audio?: string, audios?: string[] }|null|undefined} entry
   * @returns {string}
   */
  _pickAudioUrl(entry) {
    if (Array.isArray(entry?.audios) && entry.audios.length > 0) {
      const idx = (this._praiseVoiceCursor || 0) % entry.audios.length;
      this._praiseVoiceCursor = (this._praiseVoiceCursor || 0) + 1;
      return entry.audios[idx];
    }
    return entry?.audio || '';
  }

  /**
   * Check whether the current episode clear qualifies as a zero-mistake full-score clear.
   * @returns {boolean}
   */
  _isPerfectClear() {
    if (!this.state) return false;
    const {
      actionScore,
      maxActionScore,
      wrongChoiceCount,
      isAppleMode,
      earnedAppleIds,
      appleGoal,
      isDialMode,
      earnedDialIds,
      dialParts,
      isShopMode,
      earnedShopIds,
      shopStamps,
      isCardMode,
      earnedCardIds,
      cardParts,
      isGovGuardMode,
      earnedGovGuardIds,
      govGuardParts,
      isCarrierGuardMode,
      earnedCarrierGuardIds,
      carrierGuardParts,
      isFamilyGuardMode,
      earnedFamilyGuardIds,
      familyGuardParts,
      isVoiceGuardMode,
      earnedVoiceGuardIds,
      voiceGuardParts,
      isInvestGuardMode,
      earnedInvestGuardIds,
      investGuardParts,
      isSupportGuardMode,
      earnedSupportGuardIds,
      supportGuardParts,
      isRomanceGuardMode,
      earnedRomanceGuardIds,
      romanceGuardParts,
      isPinGuardMode,
      earnedPinGuardIds,
      pinGuardParts,
      discoveredClues,
      totalClues,
    } = this.state;
    const hasFullActionScore =
      maxActionScore > 0 && actionScore >= maxActionScore && wrongChoiceCount === 0;
    const hasAllClues = totalClues <= 0 || discoveredClues.size >= totalClues;
    const hasAllApples = !isAppleMode || earnedAppleIds.size >= appleGoal;
    const hasAllDial =
      !isDialMode || earnedDialIds.size >= (dialParts?.length || DIAL_9110_PARTS.length);
    const hasAllShop =
      !isShopMode || earnedShopIds.size >= (shopStamps?.length || SHOP_CHECK_STAMPS.length);
    const hasAllCard =
      !isCardMode || earnedCardIds.size >= (cardParts?.length || CARD_SHIELD_PARTS.length);
    const hasAllGovGuard =
      !isGovGuardMode ||
      earnedGovGuardIds.size >= (govGuardParts?.length || GOV_GUARD_PARTS.length);
    const hasAllCarrierGuard =
      !isCarrierGuardMode ||
      earnedCarrierGuardIds.size >= (carrierGuardParts?.length || CARRIER_GUARD_PARTS.length);
    const hasAllFamilyGuard =
      !isFamilyGuardMode ||
      earnedFamilyGuardIds.size >= (familyGuardParts?.length || FAMILY_GUARD_PARTS.length);
    const hasAllVoiceGuard =
      !isVoiceGuardMode ||
      earnedVoiceGuardIds.size >= (voiceGuardParts?.length || VOICE_GUARD_PARTS.length);
    const hasAllInvestGuard =
      !isInvestGuardMode ||
      earnedInvestGuardIds.size >= (investGuardParts?.length || INVEST_GUARD_PARTS.length);
    const hasAllSupportGuard =
      !isSupportGuardMode ||
      earnedSupportGuardIds.size >= (supportGuardParts?.length || SUPPORT_GUARD_PARTS.length);
    const hasAllRomanceGuard =
      !isRomanceGuardMode ||
      earnedRomanceGuardIds.size >= (romanceGuardParts?.length || ROMANCE_GUARD_PARTS.length);
    const hasAllPinGuard =
      !isPinGuardMode ||
      earnedPinGuardIds.size >= (pinGuardParts?.length || PIN_GUARD_PARTS.length);
    return (
      hasFullActionScore &&
      hasAllClues &&
      hasAllApples &&
      hasAllDial &&
      hasAllShop &&
      hasAllCard &&
      hasAllGovGuard &&
      hasAllCarrierGuard &&
      hasAllFamilyGuard &&
      hasAllVoiceGuard &&
      hasAllInvestGuard &&
      hasAllSupportGuard &&
      hasAllRomanceGuard &&
      hasAllPinGuard
    );
  }

  /**
   * Stop any active browser speech synthesis, effect timers, and open choice overlays.
   */
  stopSpeech() {
    this.clearEffectTimers();
    this.speechPlayer?.stop();
    this.container?.querySelectorAll('.choice-callout-overlay').forEach((node) => node.remove());
  }

  /**
   * Start an episode (playable or dummy preview).
   * @param {Record<string, string>} episode
   * @param {boolean} forcePlayDummy
   */
  async startEpisode(episode, forcePlayDummy = false) {
    this.stopSpeech();
    this.container.innerHTML = '';
    const loadingBox = el('div', 'card state-box', 'お話を読み込んでいます…');
    this.container.appendChild(loadingBox);

    if (episode.status === 'dummy' && !forcePlayDummy) {
      this.renderDummyPreview(episode);
      return;
    }

    try {
      const cleanPath = (episode.scenario_file || '').trim().replace(/^\.?\//, '');
      const lastSlash = cleanPath.lastIndexOf('/');
      const scenarioDir = lastSlash >= 0 ? `./${cleanPath.slice(0, lastSlash + 1)}` : './';
      const scenes = await loadCSV(`./${cleanPath}`);
      if (!scenes.length) {
        throw new Error('シナリオデータが空です。');
      }

      const sceneMap = new Map();
      const sceneOrder = new Map();
      let totalClues = 0;

      scenes.forEach((rawScene, idx) => {
        const scene = {
          ...rawScene,
          scene_id: (rawScene.scene_id || '').trim(),
          scene_type: (rawScene.scene_type || 'narration').trim(),
          image: (rawScene.image || '').trim(),
          next_scene_id: (rawScene.next_scene_id || '').trim(),
          choice1_next: (rawScene.choice1_next || '').trim(),
          choice2_next: (rawScene.choice2_next || '').trim(),
          choice3_next: (rawScene.choice3_next || '').trim(),
        };
        if (scene.scene_id) {
          sceneMap.set(scene.scene_id, scene);
          sceneOrder.set(scene.scene_id, idx);
        }
        if (scene.scene_type === 'sms') {
          const senderParsed = parseClueTokens(scene.sms_sender, 0);
          const bodyParsed = parseClueTokens(scene.sms_body, senderParsed.nextIndex);
          totalClues += bodyParsed.nextIndex;
        }
      });

      const maxActionScore = computeMaxActionScore(scenes);
      const rewardMode = getEpisodeRewardMode(episode);
      const appleMode = rewardMode === 'apple';
      const cardMode = rewardMode === 'cardShield';
      const govGuardMode = rewardMode === 'govGuard';
      const carrierGuardMode = rewardMode === 'carrierGuard';
      const dialMode = rewardMode === 'dial9110';
      const familyGuardMode = rewardMode === 'familyGuard';
      const shopMode = rewardMode === 'shop188';
      const voiceGuardMode = rewardMode === 'voiceGuard';
      const investGuardMode = rewardMode === 'investGuard';
      const supportGuardMode = rewardMode === 'supportGuard';
      const romanceGuardMode = rewardMode === 'romanceGuard';
      const pinGuardMode = rewardMode === 'pinGuard';
      const appleGoal = appleMode ? computeEpisodeAppleGoal(scenes, totalClues) : 0;
      this._smsPraiseCursor = 0;

      this.state = {
        episode,
        scenarioDir,
        scenes,
        sceneMap,
        sceneOrder,
        currentSceneId: scenes[0].scene_id.trim(),
        history: [],
        actionScore: 0,
        maxActionScore,
        discoveredClues: new Set(),
        totalClues,
        activeClueFeedback: null,
        showHint: false,
        rewardMode,
        isAppleMode: appleMode,
        appleGoal,
        earnedAppleIds: new Set(),
        latestAppleGain: false,
        isCardMode: cardMode,
        cardParts: CARD_SHIELD_PARTS,
        earnedCardIds: new Set(),
        latestCardGain: false,
        isGovGuardMode: govGuardMode,
        govGuardParts: GOV_GUARD_PARTS,
        earnedGovGuardIds: new Set(),
        latestGovGuardGain: false,
        isCarrierGuardMode: carrierGuardMode,
        carrierGuardParts: CARRIER_GUARD_PARTS,
        earnedCarrierGuardIds: new Set(),
        latestCarrierGuardGain: false,
        isDialMode: dialMode,
        dialParts: DIAL_9110_PARTS,
        earnedDialIds: new Set(),
        latestDialGain: false,
        isFamilyGuardMode: familyGuardMode,
        familyGuardParts: FAMILY_GUARD_PARTS,
        earnedFamilyGuardIds: new Set(),
        latestFamilyGuardGain: false,
        isShopMode: shopMode,
        shopStamps: SHOP_CHECK_STAMPS,
        earnedShopIds: new Set(),
        latestShopGain: false,
        isVoiceGuardMode: voiceGuardMode,
        voiceGuardParts: VOICE_GUARD_PARTS,
        earnedVoiceGuardIds: new Set(),
        latestVoiceGuardGain: false,
        isInvestGuardMode: investGuardMode,
        investGuardParts:
          String(episode?.episode_id || '').trim() === '8'
            ? EP8_INVEST_GUARD_PARTS
            : INVEST_GUARD_PARTS,
        earnedInvestGuardIds: new Set(),
        latestInvestGuardGain: false,
        isSupportGuardMode: supportGuardMode,
        supportGuardParts:
          String(episode?.episode_id || '').trim() === '9'
            ? EP9_SUPPORT_GUARD_PARTS
            : SUPPORT_GUARD_PARTS,
        earnedSupportGuardIds: new Set(),
        latestSupportGuardGain: false,
        isRomanceGuardMode: romanceGuardMode,
        romanceGuardParts:
          String(episode?.episode_id || '').trim() === '7'
            ? EP7_ROMANCE_GUARD_PARTS
            : ROMANCE_GUARD_PARTS,
        earnedRomanceGuardIds: new Set(),
        latestRomanceGuardGain: false,
        isPinGuardMode: pinGuardMode,
        pinGuardParts: PIN_GUARD_PARTS,
        earnedPinGuardIds: new Set(),
        latestPinGuardGain: false,
        wrongChoiceCount: 0,
        correctChoiceCount: 0,
        activeChoiceFeedback: null,
      };

      this.renderCurrentScene({ autoSpeak: true });
    } catch (err) {
      this.container.innerHTML = '';
      const errBox = el('div', 'card state-box');
      errBox.appendChild(el('h2', 'section-title', 'お話を読み込めませんでした'));
      errBox.appendChild(
        el(
          'p',
          'lead-text',
          'ファイルを読み込む途中でうまくいきませんでした。通信状態やファイル名をご確認のうえ、もう一度お試しください。'
        )
      );
      errBox.appendChild(el('p', 'muted-note', err.message));
      const backBtn = el('button', 'btn btn-primary btn-large', '📚 ストーリー一覧へもどる');
      backBtn.type = 'button';
      backBtn.addEventListener('click', () =>
        this.callbacks.onNavigateToc
          ? this.callbacks.onNavigateToc()
          : this.callbacks.onNavigateEpisodes()
      );
      errBox.appendChild(backBtn);
      this.container.appendChild(errBox);
    }
  }

  /**
   * Render a friendly preview screen for dummy episodes (2..15).
   * @param {Record<string, string>} episode
   */
  renderDummyPreview(episode) {
    this.stopSpeech();
    this.container.innerHTML = '';
    const card = el('article', 'card novel-preview-card');

    const badgeRow = el('div', 'badge-row');
    badgeRow.appendChild(el('span', 'badge badge-series', episode.series));
    badgeRow.appendChild(el('span', 'badge badge-category', episode.category));
    badgeRow.appendChild(el('span', 'badge badge-dummy', '準備中（ダミー）'));
    card.appendChild(badgeRow);

    card.appendChild(
      el('h2', 'novel-episode-heading', `第${episode.episode_id}話「${episode.episode_title}」`)
    );

    const summaryBox = el('div', 'info-panel');
    summaryBox.appendChild(el('h3', 'panel-heading', 'どんなお話？'));
    summaryBox.appendChild(el('p', 'panel-body', episode.summary));
    card.appendChild(summaryBox);

    const goalBox = el('div', 'info-panel info-panel-teal');
    goalBox.appendChild(el('h3', 'panel-heading', 'このお話で身につく行動ルール'));
    goalBox.appendChild(el('p', 'panel-body', episode.learning_goal));
    card.appendChild(goalBox);

    const cleanScenarioFile = (episode.scenario_file || '').trim();
    const folderPath = cleanScenarioFile.includes('/')
      ? cleanScenarioFile.slice(0, cleanScenarioFile.lastIndexOf('/') + 1)
      : 'data/scenarios/';

    const noticeBox = el('div', 'info-panel info-panel-amber');
    noticeBox.appendChild(el('h3', 'panel-heading', '制作・編集担当者の方へ'));
    noticeBox.appendChild(
      el(
        'p',
        'panel-body',
        `第2話以降は順次作成中です。担当者は「${cleanScenarioFile}」を編集し、同じフォルダ（${folderPath}）にイラスト画像を入れて「data/episodes.csv」の status を playable に変更すると本編として公開できます。`
      )
    );
    card.appendChild(noticeBox);

    const actions = el('div', 'action-stack');
    const tryDummyBtn = el(
      'button',
      'btn btn-secondary btn-large',
      'ダミー用テンプレート画面を試してみる'
    );
    tryDummyBtn.type = 'button';
    tryDummyBtn.addEventListener('click', () => this.startEpisode(episode, true));

    const backListBtn = el('button', 'btn btn-primary btn-large', '📚 ストーリー一覧へもどる');
    backListBtn.type = 'button';
    backListBtn.addEventListener('click', () =>
      this.callbacks.onNavigateToc
        ? this.callbacks.onNavigateToc()
        : this.callbacks.onNavigateEpisodes()
    );

    actions.appendChild(tryDummyBtn);
    actions.appendChild(backListBtn);
    card.appendChild(actions);

    this.container.appendChild(card);
  }

  /**
   * Push snapshot and transition to next scene ID.
   * @param {string} nextSceneId
   * @param {number} scoreDelta
   * @param {{ appleKey?: string|null, dialKey?: string|null, shopKey?: string|null, choiceOutcome?: 'correct'|'wrong'|null }} [meta]
   */
  advanceTo(nextSceneId, scoreDelta = 0, meta = {}) {
    if (!this.state) return;
    const targetId = (nextSceneId || '').trim();
    if (!targetId || !this.state.sceneMap.has(targetId)) {
      return;
    }

    this.clearEffectTimers();

    this.state.history.push({
      sceneId: this.state.currentSceneId,
      actionScore: this.state.actionScore,
      discoveredClues: new Set(this.state.discoveredClues),
      earnedAppleIds: new Set(this.state.earnedAppleIds),
      earnedCardIds: new Set(this.state.earnedCardIds),
      earnedDialIds: new Set(this.state.earnedDialIds),
      earnedFamilyGuardIds: new Set(this.state.earnedFamilyGuardIds),
      earnedShopIds: new Set(this.state.earnedShopIds),
      earnedVoiceGuardIds: new Set(this.state.earnedVoiceGuardIds),
      earnedInvestGuardIds: new Set(this.state.earnedInvestGuardIds),
      earnedSupportGuardIds: new Set(this.state.earnedSupportGuardIds),
      earnedRomanceGuardIds: new Set(this.state.earnedRomanceGuardIds),
      earnedPinGuardIds: new Set(this.state.earnedPinGuardIds),
      wrongChoiceCount: this.state.wrongChoiceCount,
      correctChoiceCount: this.state.correctChoiceCount,
    });

    this.state.actionScore += scoreDelta;

    let gainedApple = false;
    if (meta.appleKey && this.state.isAppleMode && !this.state.earnedAppleIds.has(meta.appleKey)) {
      this.state.earnedAppleIds.add(meta.appleKey);
      gainedApple = true;
    }

    let gainedCard = false;
    const cardGoal = this.state.cardParts?.length || CARD_SHIELD_PARTS.length;
    if (
      meta.cardKey &&
      this.state.isCardMode &&
      !this.state.earnedCardIds.has(meta.cardKey) &&
      this.state.earnedCardIds.size < cardGoal
    ) {
      this.state.earnedCardIds.add(meta.cardKey);
      gainedCard = true;
    }

    let gainedGovGuard = false;
    const govGuardGoal = this.state.govGuardParts?.length || GOV_GUARD_PARTS.length;
    if (
      meta.govGuardKey &&
      this.state.isGovGuardMode &&
      !this.state.earnedGovGuardIds.has(meta.govGuardKey) &&
      this.state.earnedGovGuardIds.size < govGuardGoal
    ) {
      this.state.earnedGovGuardIds.add(meta.govGuardKey);
      gainedGovGuard = true;
    }

    let gainedCarrierGuard = false;
    const carrierGuardGoal = this.state.carrierGuardParts?.length || CARRIER_GUARD_PARTS.length;
    if (
      meta.carrierGuardKey &&
      this.state.isCarrierGuardMode &&
      !this.state.earnedCarrierGuardIds.has(meta.carrierGuardKey) &&
      this.state.earnedCarrierGuardIds.size < carrierGuardGoal
    ) {
      this.state.earnedCarrierGuardIds.add(meta.carrierGuardKey);
      gainedCarrierGuard = true;
    }

    let gainedFamilyGuard = false;
    const familyGuardGoal = this.state.familyGuardParts?.length || FAMILY_GUARD_PARTS.length;
    if (
      meta.familyGuardKey &&
      this.state.isFamilyGuardMode &&
      !this.state.earnedFamilyGuardIds.has(meta.familyGuardKey) &&
      this.state.earnedFamilyGuardIds.size < familyGuardGoal
    ) {
      this.state.earnedFamilyGuardIds.add(meta.familyGuardKey);
      gainedFamilyGuard = true;
    }

    let gainedDial = false;
    const dialGoal = this.state.dialParts?.length || DIAL_9110_PARTS.length;
    if (
      meta.dialKey &&
      this.state.isDialMode &&
      !this.state.earnedDialIds.has(meta.dialKey) &&
      this.state.earnedDialIds.size < dialGoal
    ) {
      this.state.earnedDialIds.add(meta.dialKey);
      gainedDial = true;
    }

    let gainedShop = false;
    const shopGoal = this.state.shopStamps?.length || SHOP_CHECK_STAMPS.length;
    if (
      meta.shopKey &&
      this.state.isShopMode &&
      !this.state.earnedShopIds.has(meta.shopKey) &&
      this.state.earnedShopIds.size < shopGoal
    ) {
      this.state.earnedShopIds.add(meta.shopKey);
      gainedShop = true;
    }

    let gainedVoiceGuard = false;
    const voiceGuardGoal = this.state.voiceGuardParts?.length || VOICE_GUARD_PARTS.length;
    if (
      meta.voiceGuardKey &&
      this.state.isVoiceGuardMode &&
      !this.state.earnedVoiceGuardIds.has(meta.voiceGuardKey) &&
      this.state.earnedVoiceGuardIds.size < voiceGuardGoal
    ) {
      this.state.earnedVoiceGuardIds.add(meta.voiceGuardKey);
      gainedVoiceGuard = true;
    }

    let gainedInvestGuard = false;
    const investGuardGoal = this.state.investGuardParts?.length || INVEST_GUARD_PARTS.length;
    if (
      meta.investGuardKey &&
      this.state.isInvestGuardMode &&
      !this.state.earnedInvestGuardIds.has(meta.investGuardKey) &&
      this.state.earnedInvestGuardIds.size < investGuardGoal
    ) {
      this.state.earnedInvestGuardIds.add(meta.investGuardKey);
      gainedInvestGuard = true;
    }

    let gainedSupportGuard = false;
    const supportGuardGoal = this.state.supportGuardParts?.length || SUPPORT_GUARD_PARTS.length;
    if (
      meta.supportGuardKey &&
      this.state.isSupportGuardMode &&
      !this.state.earnedSupportGuardIds.has(meta.supportGuardKey) &&
      this.state.earnedSupportGuardIds.size < supportGuardGoal
    ) {
      this.state.earnedSupportGuardIds.add(meta.supportGuardKey);
      gainedSupportGuard = true;
    }

    let gainedRomanceGuard = false;
    const romanceGuardGoal = this.state.romanceGuardParts?.length || ROMANCE_GUARD_PARTS.length;
    if (
      meta.romanceGuardKey &&
      this.state.isRomanceGuardMode &&
      !this.state.earnedRomanceGuardIds.has(meta.romanceGuardKey) &&
      this.state.earnedRomanceGuardIds.size < romanceGuardGoal
    ) {
      this.state.earnedRomanceGuardIds.add(meta.romanceGuardKey);
      gainedRomanceGuard = true;
    }

    let gainedPinGuard = false;
    const pinGuardGoal = this.state.pinGuardParts?.length || PIN_GUARD_PARTS.length;
    if (
      meta.pinGuardKey &&
      this.state.isPinGuardMode &&
      !this.state.earnedPinGuardIds.has(meta.pinGuardKey) &&
      this.state.earnedPinGuardIds.size < pinGuardGoal
    ) {
      this.state.earnedPinGuardIds.add(meta.pinGuardKey);
      gainedPinGuard = true;
    }

    if (meta.choiceOutcome === 'correct') {
      this.state.correctChoiceCount += 1;
    } else if (meta.choiceOutcome === 'wrong') {
      this.state.wrongChoiceCount += 1;
    }

    this.state.currentSceneId = targetId;
    this.state.activeClueFeedback = null;
    this.state.activeChoiceFeedback = null;
    this.state.latestAppleGain = gainedApple;
    this.state.latestCardGain = gainedCard;
    this.state.latestGovGuardGain = gainedGovGuard;
    this.state.latestCarrierGuardGain = gainedCarrierGuard;
    this.state.latestFamilyGuardGain = gainedFamilyGuard;
    this.state.latestDialGain = gainedDial;
    this.state.latestShopGain = gainedShop;
    this.state.latestVoiceGuardGain = gainedVoiceGuard;
    this.state.latestInvestGuardGain = gainedInvestGuard;
    this.state.latestSupportGuardGain = gainedSupportGuard;
    this.state.latestRomanceGuardGain = gainedRomanceGuard;
    this.state.latestPinGuardGain = gainedPinGuard;
    this.state.showHint = false;

    this.renderCurrentScene({ autoSpeak: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Step back to previous scene inside the sound novel.
   */
  stepBack() {
    if (!this.state || this.state.history.length === 0) return;
    this.clearEffectTimers();
    const prev = this.state.history.pop();
    this.state.currentSceneId = prev.sceneId;
    this.state.actionScore = prev.actionScore;
    this.state.discoveredClues = prev.discoveredClues;
    this.state.earnedAppleIds = prev.earnedAppleIds || new Set();
    this.state.earnedCardIds = prev.earnedCardIds || new Set();
    this.state.earnedDialIds = prev.earnedDialIds || new Set();
    this.state.earnedFamilyGuardIds = prev.earnedFamilyGuardIds || new Set();
    this.state.earnedShopIds = prev.earnedShopIds || new Set();
    this.state.earnedVoiceGuardIds = prev.earnedVoiceGuardIds || new Set();
    this.state.earnedInvestGuardIds = prev.earnedInvestGuardIds || new Set();
    this.state.earnedSupportGuardIds = prev.earnedSupportGuardIds || new Set();
    this.state.earnedRomanceGuardIds = prev.earnedRomanceGuardIds || new Set();
    this.state.earnedPinGuardIds = prev.earnedPinGuardIds || new Set();
    this.state.wrongChoiceCount = prev.wrongChoiceCount || 0;
    this.state.correctChoiceCount = prev.correctChoiceCount || 0;
    this.state.activeClueFeedback = null;
    this.state.activeChoiceFeedback = null;
    this.state.latestAppleGain = false;
    this.state.latestCardGain = false;
    this.state.latestDialGain = false;
    this.state.latestFamilyGuardGain = false;
    this.state.latestShopGain = false;
    this.state.latestVoiceGuardGain = false;
    this.state.latestInvestGuardGain = false;
    this.state.latestSupportGuardGain = false;
    this.state.latestRomanceGuardGain = false;
    this.state.latestPinGuardGain = false;
    this.state.showHint = false;
    this.renderCurrentScene({ autoSpeak: true });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  /**
   * Render the active scene card.
   * @param {{ autoSpeak?: boolean }} [options]
   */
  renderCurrentScene({ autoSpeak = false } = {}) {
    if (!this.state) return;
    this.clearEffectTimers();
    const { episode, sceneMap, currentSceneId } = this.state;
    const scene = sceneMap.get(currentSceneId);
    if (!scene) return;

    this.container.innerHTML = '';

    // Scene body by scene_type
    if (scene.scene_type === 'result') {
      if (autoSpeak && !this._isPerfectClear()) {
        this.speechPlayer.speakSceneIfEnabled(scene, { scenarioDir: this.state?.scenarioDir });
      }
      this.renderResultScene(scene, { autoSpeak });
      return;
    }

    const stage = el('section', 'card novel-stage');

    const speaker = (scene.speaker || '').trim();
    const showSpeakerBadge = Boolean(speaker && !speaker.includes('案内役'));
    const speechSupported = this.speechPlayer.isSupported();

    if (scene.scene_type === 'sms') {
      this.renderSmsPhone(stage, scene);
      stage.appendChild(el('p', 'novel-text', scene.text));
      this.renderSmsFeedback(stage, scene);
      if (speechSupported) {
        const smsSpeechRow = el('div', 'novel-speaker-row novel-sms-speech-row');
        smsSpeechRow.appendChild(this._createSpeechControls(scene));
        stage.appendChild(smsSpeechRow);
      }
      this.renderSmsHintBlock(stage, scene);
    } else {
      // Scene illustration (from the episode's own folder)
      const sceneImageUrl = resolveSceneImage(this.state.scenarioDir, scene.image);
      if (sceneImageUrl) {
        stage.appendChild(
          createSceneImageFigure(
            sceneImageUrl,
            `第${episode.episode_id}話「${episode.episode_title}」の場面イラスト`
          )
        );
      }

      // Speaker badge + speech controls
      if (showSpeakerBadge || speechSupported) {
        const speakerRow = el('div', 'novel-speaker-row');
        if (showSpeakerBadge) {
          let speakerClass = 'speaker-badge';
          if (speaker.includes('あなた')) speakerClass += ' speaker-you';
          else if (speaker.includes('偽警察') || speaker.includes('偽海外駐在員') || speaker.includes('偽ショップ')) speakerClass += ' speaker-impostor';
          else if (speaker.includes('警察相談') || speaker.includes('#9110') || speaker.includes('消費生活') || speaker.includes('188') || speaker.includes('カード会社')) speakerClass += ' speaker-police';
          else if (speaker.includes('娘') || speaker.includes('姉') || speaker.includes('家族')) speakerClass += ' speaker-family';
          else if (speaker.includes('案内')) speakerClass += ' speaker-guide';
          else speakerClass += ' speaker-narration';
          speakerRow.appendChild(el('div', speakerClass, speaker));
        }

        if (speechSupported) {
          speakerRow.appendChild(this._createSpeechControls(scene));
        }

        stage.appendChild(speakerRow);
      }

      // Main novel text
      stage.appendChild(el('p', 'novel-text', scene.text));

      if (scene.scene_type === 'choice') {
        this.renderChoiceBlock(stage, scene);
      }
    }

    // Footer controls (Back one scene + Next button when applicable)
    const footer = el('div', 'novel-footer');
    if (this.state.history.length > 0) {
      const prevBtn = el('button', 'btn btn-outline btn-large', '◀ 前の場面にもどる');
      prevBtn.type = 'button';
      prevBtn.addEventListener('click', () => this.stepBack());
      footer.appendChild(prevBtn);
    }

    if (scene.scene_type !== 'choice' && scene.next_scene_id) {
      const nextLabel = scene.scene_type === 'sms' ? '確認を終えて次へ進む ▶' : 'つぎへ ▶';
      const nextBtn = el('button', 'btn btn-primary btn-large', nextLabel);
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', () => this.advanceTo(scene.next_scene_id, 0));
      footer.appendChild(nextBtn);
    }

    stage.appendChild(footer);
    this._appendRewardHud(stage, scene);
    this.container.appendChild(stage);

    if (autoSpeak) {
      this.speechPlayer.speakSceneIfEnabled(scene, { scenarioDir: this.state?.scenarioDir });
    }
  }

  /**
   * Mount the completed story tiles below the story completion (result) screen.
   * @param {Record<string, string>} episode
   */
  _mountStoryTilesBelow(episode) {
    const mountFn =
      typeof this.callbacks.onMountStoryTiles === 'function'
        ? this.callbacks.onMountStoryTiles
        : typeof this.callbacks.onMountClearedStories === 'function'
          ? this.callbacks.onMountClearedStories
          : null;
    if (!mountFn) return;

    const tilesSection = el('div', 'post-story-tiles-section story-tiles-below');
    const hasContent = mountFn(tilesSection, episode);
    if (hasContent) {
      this.container.appendChild(tilesSection);
    }
  }

  /**
   * Append the episode's reward progress HUD tile at the bottom of the stage.
   * @param {HTMLElement} stage
   * @param {Record<string, string>} scene
   */
  _appendRewardHud(stage, scene) {
    if (scene.scene_type !== 'sms' && scene.scene_type !== 'choice') return;
    const rewardHudEntries = [
      ['isAppleMode', 'renderAppleHud', 'latestAppleGain'],
      ['isCardMode', 'renderCardHud', 'latestCardGain'],
      ['isGovGuardMode', 'renderGovGuardHud', 'latestGovGuardGain'],
      ['isCarrierGuardMode', 'renderCarrierGuardHud', 'latestCarrierGuardGain'],
      ['isFamilyGuardMode', 'renderFamilyGuardHud', 'latestFamilyGuardGain'],
      ['isVoiceGuardMode', 'renderVoiceGuardHud', 'latestVoiceGuardGain'],
      ['isInvestGuardMode', 'renderInvestGuardHud', 'latestInvestGuardGain'],
      ['isSupportGuardMode', 'renderSupportGuardHud', 'latestSupportGuardGain'],
      ['isRomanceGuardMode', 'renderRomanceGuardHud', 'latestRomanceGuardGain'],
      ['isPinGuardMode', 'renderPinGuardHud', 'latestPinGuardGain'],
      ['isDialMode', 'renderDialHud', 'latestDialGain'],
      ['isShopMode', 'renderShopHud', 'latestShopGain'],
    ];
    for (const [modeKey, renderMethod, gainKey] of rewardHudEntries) {
      if (this.state[modeKey]) {
        const hud = this[renderMethod]();
        hud.classList.add('novel-reward-hud-bottom');
        stage.appendChild(hud);
        this.state[gainKey] = false;
        break;
      }
    }
  }

  /**
   * Build replay and mute/unmute buttons for the active scene.
   * @param {Record<string, string>} scene
   * @returns {HTMLElement}
   */
  _createSpeechControls(scene) {
    const controls = el('div', 'novel-speech-controls');
    const speaker = (scene.speaker || '').trim();
    const hasText = Boolean((scene.text || '').trim());

    if (hasText) {
      const replayBtn = el('button', 'btn btn-small btn-speech-replay', '🔁 もういちど聞く');
      replayBtn.type = 'button';
      replayBtn.addEventListener('click', () => {
        this.speechPlayer.speakScene(scene, { force: true, scenarioDir: this.state?.scenarioDir });
      });
      controls.appendChild(replayBtn);
    }

    const enabled = this.speechPlayer.enabled;
    const toggleBtn = el(
      'button',
      `btn btn-small btn-speech-toggle ${enabled ? 'is-on' : 'is-off'}`,
      enabled ? '🔊 音声読み上げ：オン' : '🔇 音声読み上げ：オフ'
    );
    toggleBtn.type = 'button';
    toggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
    toggleBtn.addEventListener('click', () => {
      const nextEnabled = !this.speechPlayer.enabled;
      this.speechPlayer.setEnabled(nextEnabled);
      this.renderCurrentScene({ autoSpeak: false });
      if (nextEnabled && hasText) {
        this.speechPlayer.speakScene(scene, { scenarioDir: this.state?.scenarioDir });
      }
    });
    controls.appendChild(toggleBtn);
    return controls;
  }

  /**
   * Render realistic smartphone SMS screen with interactive tappable clues.
   */
  renderSmsPhone(stage, scene) {
    const senderParsed = parseClueTokens(scene.sms_sender, 0);
    const bodyParsed = parseClueTokens(scene.sms_body, senderParsed.nextIndex);
    const isFakeWarningMode = String(this.state.episode?.episode_id || '').trim() === '9';

    const phone = el(
      'div',
      isFakeWarningMode ? 'sms-phone-frame is-fake-warning' : 'sms-phone-frame'
    );
    const phoneTop = el('div', 'sms-phone-topbar');
    phoneTop.appendChild(
      el(
        'span',
        'sms-app-title',
        isFakeWarningMode
          ? '🌐 調べもの画面（ブラウザ）'
          : this.state.isShopMode
            ? '🛒 通販サイト（購入確認画面）'
            : '💬 メッセージ（SMS）'
      )
    );
    phoneTop.appendChild(el('span', 'sms-time', scene.sms_time || ''));
    phone.appendChild(phoneTop);

    // Sender row
    const senderBar = el('div', 'sms-sender-bar');
    senderBar.appendChild(
      el(
        'span',
        'sms-sender-label',
        isFakeWarningMode || this.state.isShopMode ? 'サイトURL：' : '送り主：'
      )
    );
    const senderContent = el('span', 'sms-sender-value');
    this.appendSegments(senderContent, senderParsed.segments, scene.scene_id);
    senderBar.appendChild(senderContent);
    phone.appendChild(senderBar);

    if (isFakeWarningMode) {
      const dialog = el('div', 'fake-warning-dialog');
      const dialogHeader = el('div', 'fake-warning-dialog-header');
      dialogHeader.appendChild(el('span', '', '🚨 緊急ウイルス警告'));
      dialogHeader.appendChild(el('span', 'fake-warning-sound-pill', '🔊 警告音'));
      dialog.appendChild(dialogHeader);

      const dialogBody = el('div', 'fake-warning-dialog-body');
      this.appendSegments(dialogBody, bodyParsed.segments, scene.scene_id);
      dialog.appendChild(dialogBody);
      phone.appendChild(dialog);
    } else {
      // Message bubble
      const bubble = el('div', 'sms-bubble');
      this.appendSegments(bubble, bodyParsed.segments, scene.scene_id);
      phone.appendChild(bubble);
    }

    stage.appendChild(phone);
  }

  /**
   * Render clue discovery feedback card below the question text.
   */
  renderSmsFeedback(stage, scene) {
    // Clue discovery feedback card
    const feedbackArea = el('div', 'clue-feedback-area');
    if (this.state.activeClueFeedback) {
      const fb = el('div', 'info-panel info-panel-teal clue-feedback-card');
      fb.appendChild(
        el(
          'h3',
          'panel-heading',
          this.state.activeClueFeedback.callout || '正解！'
        )
      );
      fb.appendChild(el('p', 'panel-body', this.state.activeClueFeedback.explanation));
      feedbackArea.appendChild(fb);
    } else if (this.state.discoveredClues.size > 0) {
      const fb = el('div', 'info-panel info-panel-soft');
      fb.appendChild(
        el(
          'p',
          'panel-body',
          `現在 ${this.state.discoveredClues.size} 個見つけました！ほかの場所もタップしてみるか、下の「確認を終えて次へ進む」を押してください。`
        )
      );
      feedbackArea.appendChild(fb);
    }
    stage.appendChild(feedbackArea);
  }

  /**
   * Render the SMS hint toggle button and expandable hint card.
   */
  renderSmsHintBlock(stage, scene) {
    // Hint toggle (matches DB-003 insight: explicit close label)
    if (scene.tip_body) {
      const hintWrap = el('div', 'hint-wrap');
      const hintToggleBtn = el(
        'button',
        'btn btn-amber-outline btn-medium',
        this.state.showHint ? '💡 ヒントを閉じる' : '💡 ヒントを見る'
      );
      hintToggleBtn.type = 'button';
      hintToggleBtn.addEventListener('click', () => {
        this.state.showHint = !this.state.showHint;
        this.renderCurrentScene();
      });
      hintWrap.appendChild(hintToggleBtn);

      if (this.state.showHint) {
        const hintCard = el('div', 'info-panel info-panel-amber hint-card');
        hintCard.appendChild(el('h3', 'panel-heading', scene.tip_title || '見つけるヒント'));
        hintCard.appendChild(el('p', 'panel-body', scene.tip_body));
        const closeHintBtn = el('button', 'btn btn-outline btn-small', 'ヒントを閉じる');
        closeHintBtn.type = 'button';
        closeHintBtn.addEventListener('click', () => {
          this.state.showHint = false;
          this.renderCurrentScene();
        });
        hintCard.appendChild(closeHintBtn);
        hintWrap.appendChild(hintCard);
      }

      stage.appendChild(hintWrap);
    }
  }

  /**
   * Render text + interactive clue buttons into parent element.
   */
  appendSegments(parent, segments, sceneId) {
    segments.forEach((seg) => {
      if (seg.type === 'text') {
        parent.appendChild(document.createTextNode(seg.text));
      } else {
        const clueKey = `${sceneId}::${seg.clueId}`;
        const isFound = this.state.discoveredClues.has(clueKey);
        const btn = el(
          'button',
          `sms-clue-btn ${isFound ? 'is-found' : ''}`,
          isFound ? `✓ ${seg.text}` : seg.text
        );
        btn.type = 'button';
        btn.setAttribute('aria-pressed', isFound ? 'true' : 'false');
        btn.addEventListener('click', () => {
          const isNewClue = !this.state.discoveredClues.has(clueKey);
          this.state.discoveredClues.add(clueKey);

          let gainedApple = false;
          let gainedCard = false;
          let gainedCardPart = '';
          let gainedGovGuard = false;
          let gainedGovGuardPart = '';
          let gainedCarrierGuard = false;
          let gainedCarrierGuardPart = '';
          let gainedFamilyGuard = false;
          let gainedFamilyGuardPart = '';
          let gainedDial = false;
          let gainedDialChar = '';
          let gainedShop = false;
          let gainedShopStamp = '';
          let gainedVoiceGuard = false;
          let gainedVoiceGuardPart = '';
          let gainedInvestGuard = false;
          let gainedInvestGuardPart = '';
          let gainedSupportGuard = false;
          let gainedSupportGuardPart = '';
          let gainedRomanceGuard = false;
          let gainedRomanceGuardPart = '';
          let gainedPinGuard = false;
          let gainedPinGuardPart = '';
          const cardParts = this.state.cardParts || CARD_SHIELD_PARTS;
          const govGuardParts = this.state.govGuardParts || GOV_GUARD_PARTS;
          const carrierGuardParts = this.state.carrierGuardParts || CARRIER_GUARD_PARTS;
          const familyGuardParts = this.state.familyGuardParts || FAMILY_GUARD_PARTS;
          const dialParts = this.state.dialParts || DIAL_9110_PARTS;
          const shopStamps = this.state.shopStamps || SHOP_CHECK_STAMPS;
          const voiceGuardParts = this.state.voiceGuardParts || VOICE_GUARD_PARTS;
          const investGuardParts = this.state.investGuardParts || INVEST_GUARD_PARTS;
          const supportGuardParts = this.state.supportGuardParts || SUPPORT_GUARD_PARTS;
          const romanceGuardParts = this.state.romanceGuardParts || ROMANCE_GUARD_PARTS;
          const pinGuardParts = this.state.pinGuardParts || PIN_GUARD_PARTS;
          if (isNewClue && this.state.isAppleMode) {
            const appleKey = `clue::${clueKey}`;
            if (!this.state.earnedAppleIds.has(appleKey)) {
              this.state.earnedAppleIds.add(appleKey);
              gainedApple = true;
              this.state.latestAppleGain = true;
            }
          } else if (isNewClue && this.state.isCardMode) {
            const cardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedCardIds.has(cardKey) &&
              this.state.earnedCardIds.size < cardParts.length
            ) {
              const partIdx = this.state.earnedCardIds.size;
              this.state.earnedCardIds.add(cardKey);
              gainedCard = true;
              gainedCardPart = cardParts[partIdx] || '';
              this.state.latestCardGain = true;
            } else {
              this.state.latestCardGain = false;
            }
          } else if (isNewClue && this.state.isGovGuardMode) {
            const govGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedGovGuardIds.has(govGuardKey) &&
              this.state.earnedGovGuardIds.size < govGuardParts.length
            ) {
              const partIdx = this.state.earnedGovGuardIds.size;
              this.state.earnedGovGuardIds.add(govGuardKey);
              gainedGovGuard = true;
              gainedGovGuardPart = govGuardParts[partIdx] || '';
              this.state.latestGovGuardGain = true;
            } else {
              this.state.latestGovGuardGain = false;
            }
          } else if (isNewClue && this.state.isCarrierGuardMode) {
            const carrierGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedCarrierGuardIds.has(carrierGuardKey) &&
              this.state.earnedCarrierGuardIds.size < carrierGuardParts.length
            ) {
              const partIdx = this.state.earnedCarrierGuardIds.size;
              this.state.earnedCarrierGuardIds.add(carrierGuardKey);
              gainedCarrierGuard = true;
              gainedCarrierGuardPart = carrierGuardParts[partIdx] || '';
              this.state.latestCarrierGuardGain = true;
            } else {
              this.state.latestCarrierGuardGain = false;
            }
          } else if (isNewClue && this.state.isFamilyGuardMode) {
            const familyGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedFamilyGuardIds.has(familyGuardKey) &&
              this.state.earnedFamilyGuardIds.size < familyGuardParts.length
            ) {
              const partIdx = this.state.earnedFamilyGuardIds.size;
              this.state.earnedFamilyGuardIds.add(familyGuardKey);
              gainedFamilyGuard = true;
              gainedFamilyGuardPart = familyGuardParts[partIdx] || '';
              this.state.latestFamilyGuardGain = true;
            } else {
              this.state.latestFamilyGuardGain = false;
            }
          } else if (isNewClue && this.state.isDialMode) {
            const dialKey = `clue::${clueKey}`;
            if (
              !this.state.earnedDialIds.has(dialKey) &&
              this.state.earnedDialIds.size < dialParts.length
            ) {
              const partIdx = this.state.earnedDialIds.size;
              this.state.earnedDialIds.add(dialKey);
              gainedDial = true;
              gainedDialChar = dialParts[partIdx] || '';
              this.state.latestDialGain = true;
            } else {
              this.state.latestDialGain = false;
            }
          } else if (isNewClue && this.state.isShopMode) {
            const shopKey = `clue::${clueKey}`;
            if (
              !this.state.earnedShopIds.has(shopKey) &&
              this.state.earnedShopIds.size < shopStamps.length
            ) {
              const stampIdx = this.state.earnedShopIds.size;
              this.state.earnedShopIds.add(shopKey);
              gainedShop = true;
              gainedShopStamp = shopStamps[stampIdx] || '';
              this.state.latestShopGain = true;
            } else {
              this.state.latestShopGain = false;
            }
          } else if (isNewClue && this.state.isVoiceGuardMode) {
            const voiceGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedVoiceGuardIds.has(voiceGuardKey) &&
              this.state.earnedVoiceGuardIds.size < voiceGuardParts.length
            ) {
              const partIdx = this.state.earnedVoiceGuardIds.size;
              this.state.earnedVoiceGuardIds.add(voiceGuardKey);
              gainedVoiceGuard = true;
              gainedVoiceGuardPart = voiceGuardParts[partIdx] || '';
              this.state.latestVoiceGuardGain = true;
            } else {
              this.state.latestVoiceGuardGain = false;
            }
          } else if (isNewClue && this.state.isInvestGuardMode) {
            const investGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedInvestGuardIds.has(investGuardKey) &&
              this.state.earnedInvestGuardIds.size < investGuardParts.length
            ) {
              const partIdx = this.state.earnedInvestGuardIds.size;
              this.state.earnedInvestGuardIds.add(investGuardKey);
              gainedInvestGuard = true;
              gainedInvestGuardPart = investGuardParts[partIdx] || '';
              this.state.latestInvestGuardGain = true;
            } else {
              this.state.latestInvestGuardGain = false;
            }
          } else if (isNewClue && this.state.isSupportGuardMode) {
            const supportGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedSupportGuardIds.has(supportGuardKey) &&
              this.state.earnedSupportGuardIds.size < supportGuardParts.length
            ) {
              const partIdx = this.state.earnedSupportGuardIds.size;
              this.state.earnedSupportGuardIds.add(supportGuardKey);
              gainedSupportGuard = true;
              gainedSupportGuardPart = supportGuardParts[partIdx] || '';
              this.state.latestSupportGuardGain = true;
            } else {
              this.state.latestSupportGuardGain = false;
            }
          } else if (isNewClue && this.state.isRomanceGuardMode) {
            const romanceGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedRomanceGuardIds.has(romanceGuardKey) &&
              this.state.earnedRomanceGuardIds.size < romanceGuardParts.length
            ) {
              const partIdx = this.state.earnedRomanceGuardIds.size;
              this.state.earnedRomanceGuardIds.add(romanceGuardKey);
              gainedRomanceGuard = true;
              gainedRomanceGuardPart = romanceGuardParts[partIdx] || '';
              this.state.latestRomanceGuardGain = true;
            } else {
              this.state.latestRomanceGuardGain = false;
            }
          } else if (isNewClue && this.state.isPinGuardMode) {
            const pinGuardKey = `clue::${clueKey}`;
            if (
              !this.state.earnedPinGuardIds.has(pinGuardKey) &&
              this.state.earnedPinGuardIds.size < pinGuardParts.length
            ) {
              const partIdx = this.state.earnedPinGuardIds.size;
              this.state.earnedPinGuardIds.add(pinGuardKey);
              gainedPinGuard = true;
              gainedPinGuardPart = pinGuardParts[partIdx] || '';
              this.state.latestPinGuardGain = true;
            } else {
              this.state.latestPinGuardGain = false;
            }
          } else {
            this.state.latestAppleGain = false;
            this.state.latestCardGain = false;
            this.state.latestGovGuardGain = false;
            this.state.latestDialGain = false;
            this.state.latestShopGain = false;
            this.state.latestVoiceGuardGain = false;
            this.state.latestInvestGuardGain = false;
            this.state.latestSupportGuardGain = false;
            this.state.latestRomanceGuardGain = false;
            this.state.latestPinGuardGain = false;
          }

          const praiseEntry =
            SMS_PRAISE_PHRASES[this._smsPraiseCursor % SMS_PRAISE_PHRASES.length];
          this._smsPraiseCursor += 1;

          this.state.activeClueFeedback = {
            text: seg.text,
            explanation: seg.explanation,
            gainedApple,
            gainedCard,
            gainedCardPart,
            gainedGovGuard,
            gainedGovGuardPart,
            gainedCarrierGuard,
            gainedCarrierGuardPart,
            gainedFamilyGuard,
            gainedFamilyGuardPart,
            gainedDial,
            gainedDialChar,
            gainedShop,
            gainedShopStamp,
            gainedVoiceGuard,
            gainedVoiceGuardPart,
            gainedInvestGuard,
            gainedInvestGuardPart,
            gainedSupportGuard,
            gainedSupportGuardPart,
            gainedRomanceGuard,
            gainedRomanceGuardPart,
            gainedPinGuard,
            gainedPinGuardPart,
            callout: praiseEntry.display,
          };
          this.renderCurrentScene();

          this.speechPlayer.playAudioFile(this._pickAudioUrl(praiseEntry), {
            fallbackText: praiseEntry.speech,
            fallbackSpeaker: '称賛',
          });
        });
        parent.appendChild(btn);
      }
    });
  }

  /**
   * Render Episode 1 apple collection HUD bar.
   * @returns {HTMLElement}
   */
  renderAppleHud() {
    const earnedCount = this.state.earnedAppleIds.size;
    const goalCount = Math.max(1, this.state.appleGoal);
    const slotCount = Math.max(goalCount, earnedCount);

    const hud = el('div', 'apple-hud-bar');
    const top = el('div', 'apple-hud-top');
    top.appendChild(el('span', 'apple-hud-label', '🍎 集めたリンゴ'));
    top.appendChild(el('span', 'apple-hud-count', `${earnedCount} / ${goalCount} 個`));
    hud.appendChild(top);

    const slots = el('div', 'apple-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute('aria-label', `集めたリンゴ ${earnedCount}個 / 全${goalCount}個`);
    for (let i = 0; i < slotCount; i++) {
      const isEarned = i < earnedCount;
      const isNewest = this.state.latestAppleGain && i === earnedCount - 1;
      const slot = el(
        'span',
        `apple-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        '🍎'
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    }
    hud.appendChild(slots);

    hud.appendChild(
      el(
        'p',
        'apple-hud-note',
        '1つ正解するたびにリンゴを1つゲット！全問正解で黄金のリンゴ＆免許皆伝の巻物が授与されます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 5 #9110 dial assembly HUD bar.
   * @returns {HTMLElement}
   */
  renderDialHud() {
    const dialParts = this.state.dialParts || DIAL_9110_PARTS;
    const goalCount = dialParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedDialIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'dial-hud-bar');
    const top = el('div', 'dial-hud-top');
    top.appendChild(el('span', 'dial-hud-label', '📞 正しい相談先につなぐ（ダイヤル完成）'));
    top.appendChild(
      el(
        'span',
        `dial-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '📞 #9110 完成！' : `${earnedCount} / ${goalCount} パーツ`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'dial-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `警察相談専用電話 ダイヤルパーツ ${earnedCount}個 / 全${goalCount}個`
    );
    dialParts.forEach((digit, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestDialGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `dial-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? digit : '？'
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);

    const assembled = dialParts
      .map((digit, idx) => (idx < earnedCount ? digit : '□'))
      .join(' ');
    hud.appendChild(
      el('p', 'dial-hud-preview', `現在のダイヤル：${assembled}`)
    );

    hud.appendChild(
      el(
        'p',
        'dial-hud-note',
        '1問正解するごとに数字パーツ「#」「9」「1」「1」「0」を1つ獲得！全問正解で『警察相談専用電話（#9110）』が開通します。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 10 fake-shop eye-for-quality check stamp HUD bar.
   * @returns {HTMLElement}
   */
  renderShopHud() {
    const shopStamps = this.state.shopStamps || SHOP_CHECK_STAMPS;
    const goalCount = shopStamps.length;
    const earnedCount = Math.min(goalCount, this.state.earnedShopIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'shop-hud-bar');
    const top = el('div', 'shop-hud-top');
    top.appendChild(el('span', 'shop-hud-label', '🔍 安心お買い物チェック印'));
    top.appendChild(
      el(
        'span',
        `shop-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🔍 5つコンプリート！' : `${earnedCount} / ${goalCount} 印`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'shop-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `安心お買い物チェック印 ${earnedCount}個 / 全${goalCount}個`
    );
    shopStamps.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestShopGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `shop-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'shop-hud-note',
        '1問正解するごとにチェック印【価格】【表記】【支払】【会社】【相談】を獲得！全問正解で『黄金の目利きルーペ』＆『半額ワナ見抜きの黄金てんびん』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 2 card-defense shield parts HUD bar.
   * @returns {HTMLElement}
   */
  renderCardHud() {
    const cardParts = this.state.cardParts || CARD_SHIELD_PARTS;
    const goalCount = cardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedCardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'card-hud-bar');
    const top = el('div', 'card-hud-top');
    top.appendChild(el('span', 'card-hud-label', '🛡️ カード防衛シールド'));
    top.appendChild(
      el(
        'span',
        `card-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🛡️ 5パーツ揃いました！' : `${earnedCount} / ${goalCount} パーツ`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'card-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `カード防衛パーツ ${earnedCount}個 / 全${goalCount}個`
    );
    cardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestCardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `card-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'card-hud-note',
        '1問正解するごとに防衛パーツ【発信元】【急かし】【URL】【裏面確認】【窓口電話】を獲得！全問正解で『黄金のカード防衛シールド』＆『カードうらめんのまほう鏡』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 3 official confirmation stamps HUD bar.
   * @returns {HTMLElement}
   */
  renderGovGuardHud() {
    const govGuardParts = this.state.govGuardParts || GOV_GUARD_PARTS;
    const goalCount = govGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedGovGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'gov-hud-bar');
    const top = el('div', 'gov-hud-top');
    top.appendChild(el('span', 'gov-hud-label', '🏛️ 市役所・公式確認スタンプ'));
    top.appendChild(
      el(
        'span',
        `gov-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🏛️ 4印揃いました！' : `${earnedCount} / ${goalCount} 印`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'gov-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `公式確認スタンプ ${earnedCount}個 / 全${goalCount}個`
    );
    govGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestGovGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `gov-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'gov-hud-note',
        '1問正解するごとに公式確認スタンプ【海外番号】【急かし罠】【偽URL】【公式確認】を獲得！全問正解で『黄金の公式確認印』＆『ほんもの市役所のまほう伝書バト』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 4 carrier-guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderCarrierGuardHud() {
    const carrierGuardParts = this.state.carrierGuardParts || CARRIER_GUARD_PARTS;
    const goalCount = carrierGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedCarrierGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'carrier-hud-bar');
    const top = el('div', 'carrier-hud-top');
    top.appendChild(el('span', 'carrier-hud-label', '📶 安心回線チェック'));
    top.appendChild(
      el(
        'span',
        `carrier-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '📶 5パーツ揃いました！' : `${earnedCount} / ${goalCount} パーツ`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'carrier-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `安心回線パーツ ${earnedCount}個 / 全${goalCount}個`
    );
    carrierGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestCarrierGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `carrier-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'carrier-hud-note',
        '1問正解するごとに安心回線パーツ【海外番号】【停止急かし】【偽URL】【リンク拒否】【公式確認】を獲得！全問正解で『黄金の安心回線シールド』＆『とまらないスマホの虹色アンテナ』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 6 family-password-key parts HUD bar.
   * @returns {HTMLElement}
   */
  renderFamilyGuardHud() {
    const familyGuardParts = this.state.familyGuardParts || FAMILY_GUARD_PARTS;
    const goalCount = familyGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedFamilyGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'family-hud-bar');
    const top = el('div', 'family-hud-top');
    top.appendChild(el('span', 'family-hud-label', '🔑 家族の合言葉チェック'));
    top.appendChild(
      el(
        'span',
        `family-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🔑 5パーツ揃いました！' : `${earnedCount} / ${goalCount} パーツ`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'family-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `合言葉パーツ ${earnedCount}個 / 全${goalCount}個`
    );
    familyGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestFamilyGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `family-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'family-hud-note',
        '1問正解するごとに合言葉パーツ【新アカウント】【親への口止め】【他人名義口座】【返信ストップ】【合言葉確認】を獲得！全問正解で『黄金の合言葉キー』＆『家族の合言葉・ほっこり宝箱』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 11 voice-guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderVoiceGuardHud() {
    const voiceGuardParts = this.state.voiceGuardParts || VOICE_GUARD_PARTS;
    const goalCount = voiceGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedVoiceGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'voice-hud-bar');
    const top = el('div', 'voice-hud-top');
    top.appendChild(el('span', 'voice-hud-label', '🎙️ 声確認ガード'));
    top.appendChild(
      el(
        'span',
        `voice-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🎙️ 5ガード揃いました！' : `${earnedCount} / ${goalCount} ガード`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'voice-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `声確認ガード ${earnedCount}個 / 全${goalCount}個`
    );
    voiceGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestVoiceGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `voice-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'voice-hud-note',
        '1問正解するごとに声確認ガード【番号確認】【急かし見破り】【口止め拒否】【別経路確認】【窓口相談】を獲得！全問正解で『黄金のボイスガード』＆『ほんものの声ききわけ・黄金の貝がら』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render Episode 12 invest-guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderInvestGuardHud() {
    const investGuardParts = this.state.investGuardParts || INVEST_GUARD_PARTS;
    const goalCount = investGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedInvestGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'invest-hud-bar');
    const top = el('div', 'invest-hud-top');
    top.appendChild(el('span', 'invest-hud-label', '🛡️ 資産防衛ガード'));
    top.appendChild(
      el(
        'span',
        `invest-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🛡️ 5ガード揃いました！' : `${earnedCount} / ${goalCount} ガード`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'invest-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `資産ガード ${earnedCount}個 / 全${goalCount}個`
    );
    investGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestInvestGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `invest-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    const epIdStr = String(this.state?.episode?.episode_id || '').trim();
    const keepsakeName =
      epIdStr === '8'
        ? 'まぼろしグラフ見抜きの黄金そろばん'
        : 'うまい話を見抜く・黄金のまねき猫';
    hud.appendChild(
      el(
        'p',
        'invest-hud-note',
        `1問正解するごとに資産ガード【広告見破り】【特別枠拒否】【個人口座断】【送金中止】【窓口相談】を獲得！全問正解で『黄金の資産防衛シールド』＆『${keepsakeName}』が贈られます。`
      )
    );
    return hud;
  }

  /**
   * Render Episode 13 support-guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderSupportGuardHud() {
    const supportGuardParts = this.state.supportGuardParts || SUPPORT_GUARD_PARTS;
    const goalCount = supportGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedSupportGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'support-hud-bar');
    const top = el('div', 'support-hud-top');
    top.appendChild(el('span', 'support-hud-label', '🛡️ サポート詐欺防衛ガード'));
    top.appendChild(
      el(
        'span',
        `support-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🛡️ 5ガード揃いました！' : `${earnedCount} / ${goalCount} ガード`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'support-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `サポートガード ${earnedCount}個 / 全${goalCount}個`
    );
    supportGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestSupportGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `support-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    const epIdStr = String(this.state?.episode?.episode_id || '').trim();
    const keepsakeName =
      epIdStr === '9'
        ? 'しずかな森の魔法スイッチ'
        : '遠隔ワナをシャットアウト・黄金のあんしん扉';
    hud.appendChild(
      el(
        'p',
        'support-hud-note',
        `1問正解するごとにサポートガード【警告見破り】【遠隔拒否】【電子マネー断】【通話遮断】【窓口相談】を獲得！全問正解で『黄金のサポートシールド』＆『${keepsakeName}』が贈られます。`
      )
    );
    return hud;
  }

  /**
   * Render Episode 14 romance-guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderRomanceGuardHud() {
    const romanceGuardParts = this.state.romanceGuardParts || ROMANCE_GUARD_PARTS;
    const goalCount = romanceGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedRomanceGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'romance-hud-bar');
    const top = el('div', 'romance-hud-top');
    top.appendChild(el('span', 'romance-hud-label', '💖 ロマンス詐欺見守りガード'));
    top.appendChild(
      el(
        'span',
        `romance-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '💖 5ガード揃いました！' : `${earnedCount} / ${goalCount} ガード`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'romance-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `見守りガード ${earnedCount}個 / 全${goalCount}個`
    );
    romanceGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestRomanceGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `romance-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    const epIdStr = String(this.state?.episode?.episode_id || '').trim();
    const keepsakeName =
      epIdStr === '7'
        ? 'おしゃべり縁側の茶柱'
        : '海のむこうを見通す・黄金の望遠鏡';
    hud.appendChild(
      el(
        'p',
        'romance-hud-note',
        `1問正解するごとに見守りガード【面識確認】【税関の罠】【送金拒否】【冷静判断】【窓口相談】を獲得！全問正解で『黄金のハートガード』＆『${keepsakeName}』が贈られます。`
      )
    );
    return hud;
  }

  /**
   * Render Episode 15 PIN guard parts HUD bar.
   * @returns {HTMLElement}
   */
  renderPinGuardHud() {
    const pinGuardParts = this.state.pinGuardParts || PIN_GUARD_PARTS;
    const goalCount = pinGuardParts.length;
    const earnedCount = Math.min(goalCount, this.state.earnedPinGuardIds.size);
    const isComplete = earnedCount >= goalCount;

    const hud = el('div', 'pin-hud-bar');
    const top = el('div', 'pin-hud-top');
    top.appendChild(el('span', 'pin-hud-label', '🔐 暗証番号・カード防犯ガード'));
    top.appendChild(
      el(
        'span',
        `pin-hud-count ${isComplete ? 'is-complete' : ''}`,
        isComplete ? '🔐 5ガード揃いました！' : `${earnedCount} / ${goalCount} ガード`
      )
    );
    hud.appendChild(top);

    const slots = el('div', 'pin-slots');
    slots.setAttribute('role', 'img');
    slots.setAttribute(
      'aria-label',
      `防犯ガード ${earnedCount}個 / 全${goalCount}個`
    );
    pinGuardParts.forEach((label, idx) => {
      const isEarned = idx < earnedCount;
      const isNewest = this.state.latestPinGuardGain && idx === earnedCount - 1;
      const slot = el(
        'span',
        `pin-slot ${isEarned ? 'is-earned' : 'is-empty'}${isNewest ? ' is-newly-earned' : ''}`,
        isEarned ? `✓ ${label}` : label
      );
      slot.setAttribute('aria-hidden', 'true');
      slots.appendChild(slot);
    });
    hud.appendChild(slots);


    hud.appendChild(
      el(
        'p',
        'pin-hud-note',
        '1問正解するごとに防犯ガード【発信元】【カード死守】【暗証厳守】【通話遮断】【110確認】を獲得！全問正解で『黄金の暗証ガード』＆『暗証とカードを守る・黄金のあんしん金庫』が贈られます。'
      )
    );
    return hud;
  }

  /**
   * Render up to 3 large choice buttons.
   */
  renderChoiceBlock(stage, scene) {
    const choiceList = el('div', 'choice-list');
    const choices = [];
    for (let idx = 1; idx <= 3; idx++) {
      const label = (scene[`choice${idx}_label`] || '').trim();
      const nextId = (scene[`choice${idx}_next`] || '').trim();
      const score = Number.parseInt(scene[`choice${idx}_score`] || '0', 10) || 0;
      if (!label || !nextId) continue;
      choices.push({ label, nextId, score });
    }

    const maxSceneChoiceScore = choices.reduce((max, item) => Math.max(max, item.score), 0);

    choices.forEach((choice) => {
      const btn = el('button', 'btn btn-choice btn-large', choice.label);
      btn.type = 'button';
      btn.addEventListener('click', () =>
        this.handleChoiceSelect(scene, { ...choice, maxSceneChoiceScore })
      );
      choiceList.appendChild(btn);
    });
    stage.appendChild(choiceList);
  }

  /**
   * Handle choice click: show praise/trap feedback overlay + audio, then proceed on button tap.
   * @param {Record<string, string>} scene
   * @param {{ label: string, nextId: string, score: number, maxSceneChoiceScore: number }} choice
   */
  handleChoiceSelect(scene, choice) {
    if (!this.state) return;
    if (choice.maxSceneChoiceScore <= 0) {
      this.advanceTo(choice.nextId, choice.score);
      return;
    }

    const isCorrect = choice.score > 0;
    const phrase = isCorrect
      ? this._pickPhrase(PRAISE_PHRASES, '_lastPraiseIdx')
      : TRAP_PHRASE;

    const appleKey = isCorrect && this.state.isAppleMode ? `choice::${scene.scene_id}` : null;
    const gainedApple = Boolean(appleKey && !this.state.earnedAppleIds.has(appleKey));
    const appleCount = this.state.earnedAppleIds.size + (gainedApple ? 1 : 0);

    const dialParts = this.state.dialParts || DIAL_9110_PARTS;
    const dialGoal = dialParts.length;
    const dialKey = isCorrect && this.state.isDialMode ? `choice::${scene.scene_id}` : null;
    const gainedDial = Boolean(
      dialKey &&
        !this.state.earnedDialIds.has(dialKey) &&
        this.state.earnedDialIds.size < dialGoal
    );
    const gainedDialChar = gainedDial ? dialParts[this.state.earnedDialIds.size] || '' : '';
    const dialCount = this.state.earnedDialIds.size + (gainedDial ? 1 : 0);

    const shopStamps = this.state.shopStamps || SHOP_CHECK_STAMPS;
    const shopGoal = shopStamps.length;
    const shopKey = isCorrect && this.state.isShopMode ? `choice::${scene.scene_id}` : null;
    const gainedShop = Boolean(
      shopKey &&
        !this.state.earnedShopIds.has(shopKey) &&
        this.state.earnedShopIds.size < shopGoal
    );
    const gainedShopStamp = gainedShop ? shopStamps[this.state.earnedShopIds.size] || '' : '';
    const shopCount = this.state.earnedShopIds.size + (gainedShop ? 1 : 0);

    const cardParts = this.state.cardParts || CARD_SHIELD_PARTS;
    const cardGoal = cardParts.length;
    const cardKey = isCorrect && this.state.isCardMode ? `choice::${scene.scene_id}` : null;
    const gainedCard = Boolean(
      cardKey &&
        !this.state.earnedCardIds.has(cardKey) &&
        this.state.earnedCardIds.size < cardGoal
    );
    const gainedCardPart = gainedCard ? cardParts[this.state.earnedCardIds.size] || '' : '';
    const cardCount = this.state.earnedCardIds.size + (gainedCard ? 1 : 0);

    const govGuardParts = this.state.govGuardParts || GOV_GUARD_PARTS;
    const govGuardGoal = govGuardParts.length;
    const govGuardKey =
      isCorrect && this.state.isGovGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedGovGuard = Boolean(
      govGuardKey &&
        !this.state.earnedGovGuardIds.has(govGuardKey) &&
        this.state.earnedGovGuardIds.size < govGuardGoal
    );
    const gainedGovGuardPart = gainedGovGuard
      ? govGuardParts[this.state.earnedGovGuardIds.size] || ''
      : '';
    const govGuardCount =
      this.state.earnedGovGuardIds.size + (gainedGovGuard ? 1 : 0);

    const carrierGuardParts = this.state.carrierGuardParts || CARRIER_GUARD_PARTS;
    const carrierGuardGoal = carrierGuardParts.length;
    const carrierGuardKey =
      isCorrect && this.state.isCarrierGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedCarrierGuard = Boolean(
      carrierGuardKey &&
        !this.state.earnedCarrierGuardIds.has(carrierGuardKey) &&
        this.state.earnedCarrierGuardIds.size < carrierGuardGoal
    );
    const gainedCarrierGuardPart = gainedCarrierGuard
      ? carrierGuardParts[this.state.earnedCarrierGuardIds.size] || ''
      : '';
    const carrierGuardCount =
      this.state.earnedCarrierGuardIds.size + (gainedCarrierGuard ? 1 : 0);

    const familyGuardParts = this.state.familyGuardParts || FAMILY_GUARD_PARTS;
    const familyGuardGoal = familyGuardParts.length;
    const familyGuardKey =
      isCorrect && this.state.isFamilyGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedFamilyGuard = Boolean(
      familyGuardKey &&
        !this.state.earnedFamilyGuardIds.has(familyGuardKey) &&
        this.state.earnedFamilyGuardIds.size < familyGuardGoal
    );
    const gainedFamilyGuardPart = gainedFamilyGuard
      ? familyGuardParts[this.state.earnedFamilyGuardIds.size] || ''
      : '';
    const familyGuardCount =
      this.state.earnedFamilyGuardIds.size + (gainedFamilyGuard ? 1 : 0);

    const voiceGuardParts = this.state.voiceGuardParts || VOICE_GUARD_PARTS;
    const voiceGuardGoal = voiceGuardParts.length;
    const voiceGuardKey =
      isCorrect && this.state.isVoiceGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedVoiceGuard = Boolean(
      voiceGuardKey &&
        !this.state.earnedVoiceGuardIds.has(voiceGuardKey) &&
        this.state.earnedVoiceGuardIds.size < voiceGuardGoal
    );
    const gainedVoiceGuardPart = gainedVoiceGuard
      ? voiceGuardParts[this.state.earnedVoiceGuardIds.size] || ''
      : '';
    const voiceGuardCount =
      this.state.earnedVoiceGuardIds.size + (gainedVoiceGuard ? 1 : 0);

    const investGuardParts = this.state.investGuardParts || INVEST_GUARD_PARTS;
    const investGuardGoal = investGuardParts.length;
    const investGuardKey =
      isCorrect && this.state.isInvestGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedInvestGuard = Boolean(
      investGuardKey &&
        !this.state.earnedInvestGuardIds.has(investGuardKey) &&
        this.state.earnedInvestGuardIds.size < investGuardGoal
    );
    const gainedInvestGuardPart = gainedInvestGuard
      ? investGuardParts[this.state.earnedInvestGuardIds.size] || ''
      : '';
    const investGuardCount =
      this.state.earnedInvestGuardIds.size + (gainedInvestGuard ? 1 : 0);

    const supportGuardParts = this.state.supportGuardParts || SUPPORT_GUARD_PARTS;
    const supportGuardGoal = supportGuardParts.length;
    const supportGuardKey =
      isCorrect && this.state.isSupportGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedSupportGuard = Boolean(
      supportGuardKey &&
        !this.state.earnedSupportGuardIds.has(supportGuardKey) &&
        this.state.earnedSupportGuardIds.size < supportGuardGoal
    );
    const gainedSupportGuardPart = gainedSupportGuard
      ? supportGuardParts[this.state.earnedSupportGuardIds.size] || ''
      : '';
    const supportGuardCount =
      this.state.earnedSupportGuardIds.size + (gainedSupportGuard ? 1 : 0);

    const romanceGuardParts = this.state.romanceGuardParts || ROMANCE_GUARD_PARTS;
    const romanceGuardGoal = romanceGuardParts.length;
    const romanceGuardKey =
      isCorrect && this.state.isRomanceGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedRomanceGuard = Boolean(
      romanceGuardKey &&
        !this.state.earnedRomanceGuardIds.has(romanceGuardKey) &&
        this.state.earnedRomanceGuardIds.size < romanceGuardGoal
    );
    const gainedRomanceGuardPart = gainedRomanceGuard
      ? romanceGuardParts[this.state.earnedRomanceGuardIds.size] || ''
      : '';
    const romanceGuardCount =
      this.state.earnedRomanceGuardIds.size + (gainedRomanceGuard ? 1 : 0);

    const pinGuardParts = this.state.pinGuardParts || PIN_GUARD_PARTS;
    const pinGuardGoal = pinGuardParts.length;
    const pinGuardKey = isCorrect && this.state.isPinGuardMode ? `choice::${scene.scene_id}` : null;
    const gainedPinGuard = Boolean(
      pinGuardKey &&
        !this.state.earnedPinGuardIds.has(pinGuardKey) &&
        this.state.earnedPinGuardIds.size < pinGuardGoal
    );
    const gainedPinGuardPart = gainedPinGuard
      ? pinGuardParts[this.state.earnedPinGuardIds.size] || ''
      : '';
    const pinGuardCount = this.state.earnedPinGuardIds.size + (gainedPinGuard ? 1 : 0);

    this.state.activeChoiceFeedback = {
      isCorrect,
      phrase,
      nextId: choice.nextId,
      score: choice.score,
      appleKey,
      gainedApple,
      appleCount,
      appleGoal: this.state.appleGoal,
      cardKey,
      gainedCard,
      gainedCardPart,
      cardCount,
      cardGoal,
      govGuardKey,
      gainedGovGuard,
      gainedGovGuardPart,
      govGuardCount,
      govGuardGoal,
      carrierGuardKey,
      gainedCarrierGuard,
      gainedCarrierGuardPart,
      carrierGuardCount,
      carrierGuardGoal,
      familyGuardKey,
      gainedFamilyGuard,
      gainedFamilyGuardPart,
      familyGuardCount,
      familyGuardGoal,
      voiceGuardKey,
      gainedVoiceGuard,
      gainedVoiceGuardPart,
      voiceGuardCount,
      voiceGuardGoal,
      investGuardKey,
      gainedInvestGuard,
      gainedInvestGuardPart,
      investGuardCount,
      investGuardGoal,
      supportGuardKey,
      gainedSupportGuard,
      gainedSupportGuardPart,
      supportGuardCount,
      supportGuardGoal,
      romanceGuardKey,
      gainedRomanceGuard,
      gainedRomanceGuardPart,
      romanceGuardCount,
      romanceGuardGoal,
      pinGuardKey,
      gainedPinGuard,
      gainedPinGuardPart,
      pinGuardCount,
      pinGuardGoal,
      dialKey,
      gainedDial,
      gainedDialChar,
      dialCount,
      dialGoal,
      shopKey,
      gainedShop,
      gainedShopStamp,
      shopCount,
      shopGoal,
    };

    this.renderChoiceCalloutOverlay();

    this.speechPlayer.playAudioFile(this._pickAudioUrl(phrase), {
      fallbackText: phrase.speech,
      fallbackSpeaker: isCorrect ? '称賛' : '罠',
    });
  }

  /**
   * Render dramatic praise/trap feedback modal over the active scene.
   */
  renderChoiceCalloutOverlay() {
    const fb = this.state?.activeChoiceFeedback;
    if (!fb) return;

    this.container.querySelectorAll('.choice-callout-overlay').forEach((node) => node.remove());

    const overlay = el('div', 'choice-callout-overlay');
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'choice-callout-stamp');

    const card = el(
      'div',
      `choice-callout-card ${fb.isCorrect ? 'is-correct' : 'is-wrong'}`
    );

    card.appendChild(
      el('span', 'choice-callout-kicker', fb.isCorrect ? '✨ 大正解！ ✨' : '⚠️ ご注意！ ⚠️')
    );

    const stamp = el('h3', 'choice-callout-stamp', fb.phrase.display);
    stamp.id = 'choice-callout-stamp';
    card.appendChild(stamp);

    card.appendChild(el('p', 'choice-callout-sub', fb.phrase.sub));

    if (fb.gainedApple) {
      card.appendChild(
        el(
          'div',
          'choice-callout-apple-gain',
          `🍎 りんごを1つゲット！（現在 ${fb.appleCount} / ${fb.appleGoal} 個）`
        )
      );
    } else if (fb.gainedDial) {
      const dialGainText =
        fb.dialCount >= fb.dialGoal
          ? `📞 最後の数字パーツ「${fb.gainedDialChar}」をゲット！『#9110』ダイヤル完成！`
          : `📞 数字パーツ「${fb.gainedDialChar}」をゲット！（現在 ${fb.dialCount} / ${fb.dialGoal} パーツ）`;
      card.appendChild(el('div', 'choice-callout-dial-gain', dialGainText));
    } else if (fb.gainedCard) {
      const cardGainText =
        fb.cardCount >= fb.cardGoal
          ? `🛡️ 最後の防衛パーツ【${fb.gainedCardPart}】を獲得！5つすべて揃いました！`
          : `🛡️ 防衛パーツ【${fb.gainedCardPart}】を獲得！（現在 ${fb.cardCount} / ${fb.cardGoal} パーツ）`;
      card.appendChild(el('div', 'choice-callout-card-gain', cardGainText));
    } else if (fb.gainedGovGuard) {
      const govGainText =
        fb.govGuardCount >= fb.govGuardGoal
          ? `🏛️ 最後の公式確認スタンプ【${fb.gainedGovGuardPart}】を獲得！4つすべて揃いました！`
          : `🏛️ 公式確認スタンプ【${fb.gainedGovGuardPart}】を獲得！（現在 ${fb.govGuardCount} / ${fb.govGuardGoal} 印）`;
      card.appendChild(el('div', 'choice-callout-gov-gain', govGainText));
    } else if (fb.gainedCarrierGuard) {
      const carrierGainText =
        fb.carrierGuardCount >= fb.carrierGuardGoal
          ? `📶 最後の安心回線パーツ【${fb.gainedCarrierGuardPart}】を獲得！5つすべて揃いました！`
          : `📶 安心回線パーツ【${fb.gainedCarrierGuardPart}】を獲得！（現在 ${fb.carrierGuardCount} / ${fb.carrierGuardGoal} パーツ）`;
      card.appendChild(el('div', 'choice-callout-carrier-gain', carrierGainText));
    } else if (fb.gainedFamilyGuard) {
      const familyGainText =
        fb.familyGuardCount >= fb.familyGuardGoal
          ? `🔑 最後の合言葉パーツ【${fb.gainedFamilyGuardPart}】を獲得！5つすべて揃いました！`
          : `🔑 合言葉パーツ【${fb.gainedFamilyGuardPart}】を獲得！（現在 ${fb.familyGuardCount} / ${fb.familyGuardGoal} パーツ）`;
      card.appendChild(el('div', 'choice-callout-family-gain', familyGainText));
    } else if (fb.gainedShop) {
      const shopGainText =
        fb.shopCount >= fb.shopGoal
          ? `🔍 最後のチェック印【${fb.gainedShopStamp}】を獲得！5つすべて揃いました！`
          : `🔍 チェック印【${fb.gainedShopStamp}】を獲得！（現在 ${fb.shopCount} / ${fb.shopGoal} 印）`;
      card.appendChild(el('div', 'choice-callout-shop-gain', shopGainText));
    } else if (fb.gainedVoiceGuard) {
      const voiceGainText =
        fb.voiceGuardCount >= fb.voiceGuardGoal
          ? `🎙️ 最後の声確認ガード【${fb.gainedVoiceGuardPart}】を獲得！5つすべて揃いました！`
          : `🎙️ 声確認ガード【${fb.gainedVoiceGuardPart}】を獲得！（現在 ${fb.voiceGuardCount} / ${fb.voiceGuardGoal} ガード）`;
      card.appendChild(el('div', 'choice-callout-voice-gain', voiceGainText));
    } else if (fb.gainedInvestGuard) {
      const investGainText =
        fb.investGuardCount >= fb.investGuardGoal
          ? `🛡️ 最後の資産ガード【${fb.gainedInvestGuardPart}】を獲得！5つすべて揃いました！`
          : `🛡️ 資産ガード【${fb.gainedInvestGuardPart}】を獲得！（現在 ${fb.investGuardCount} / ${fb.investGuardGoal} ガード）`;
      card.appendChild(el('div', 'choice-callout-invest-gain', investGainText));
    } else if (fb.gainedSupportGuard) {
      const supportGainText =
        fb.supportGuardCount >= fb.supportGuardGoal
          ? `🛡️ 最後のサポートガード【${fb.gainedSupportGuardPart}】を獲得！5つすべて揃いました！`
          : `🛡️ サポートガード【${fb.gainedSupportGuardPart}】を獲得！（現在 ${fb.supportGuardCount} / ${fb.supportGuardGoal} ガード）`;
      card.appendChild(el('div', 'choice-callout-support-gain', supportGainText));
    } else if (fb.gainedRomanceGuard) {
      const romanceGainText =
        fb.romanceGuardCount >= fb.romanceGuardGoal
          ? `💖 最後の見守りガード【${fb.gainedRomanceGuardPart}】を獲得！5つすべて揃いました！`
          : `💖 見守りガード【${fb.gainedRomanceGuardPart}】を獲得！（現在 ${fb.romanceGuardCount} / ${fb.romanceGuardGoal} ガード）`;
      card.appendChild(el('div', 'choice-callout-romance-gain', romanceGainText));
    } else if (fb.gainedPinGuard) {
      const pinGainText =
        fb.pinGuardCount >= fb.pinGuardGoal
          ? `🔐 最後の防犯ガード【${fb.gainedPinGuardPart}】を獲得！5つすべて揃いました！`
          : `🔐 防犯ガード【${fb.gainedPinGuardPart}】を獲得！（現在 ${fb.pinGuardCount} / ${fb.pinGuardGoal} ガード）`;
      card.appendChild(el('div', 'choice-callout-pin-gain', pinGainText));
    }

    const nextBtn = el(
      'button',
      `btn btn-large choice-callout-next ${fb.isCorrect ? 'btn-primary' : 'btn-secondary'}`,
      'つぎへ進む ▶'
    );
    nextBtn.type = 'button';
    nextBtn.addEventListener('click', () => {
      overlay.remove();
      this.advanceTo(fb.nextId, fb.score, {
        appleKey: fb.appleKey,
        cardKey: fb.cardKey,
        govGuardKey: fb.govGuardKey,
        carrierGuardKey: fb.carrierGuardKey,
        familyGuardKey: fb.familyGuardKey,
        dialKey: fb.dialKey,
        shopKey: fb.shopKey,
        voiceGuardKey: fb.voiceGuardKey,
        investGuardKey: fb.investGuardKey,
        supportGuardKey: fb.supportGuardKey,
        romanceGuardKey: fb.romanceGuardKey,
        pinGuardKey: fb.pinGuardKey,
        choiceOutcome: fb.isCorrect ? 'correct' : 'wrong',
      });
    });
    card.appendChild(nextBtn);

    overlay.appendChild(card);
    this.container.appendChild(overlay);
    nextBtn.focus({ preventScroll: true });
  }

  /**
   * Build the two-stage Perfect Clear showcase (Golden Apple or #9110 Dial Opening + Master Scroll).
   * @param {{ episode: Record<string, string>, appleCount: number, dialCount: number, discoveredCount: number, totalClues: number, autoSpeak: boolean }} opts
   * @returns {HTMLElement}
   */
  _createPerfectClearShowcase({
    episode,
    appleCount,
    cardCount,
    govGuardCount,
    carrierGuardCount,
    familyGuardCount,
    dialCount,
    shopCount,
    voiceGuardCount,
    investGuardCount,
    supportGuardCount,
    romanceGuardCount,
    pinGuardCount,
    discoveredCount,
    totalClues,
    autoSpeak,
  }) {
    const isCardMode = Boolean(this.state.isCardMode);
    const isGovGuardMode = Boolean(this.state.isGovGuardMode);
    const isCarrierGuardMode = Boolean(this.state.isCarrierGuardMode);
    const isFamilyGuardMode = Boolean(this.state.isFamilyGuardMode);
    const isDialMode = Boolean(this.state.isDialMode);
    const isShopMode = Boolean(this.state.isShopMode);
    const isVoiceGuardMode = Boolean(this.state.isVoiceGuardMode);
    const isInvestGuardMode = Boolean(this.state.isInvestGuardMode);
    const isSupportGuardMode = Boolean(this.state.isSupportGuardMode);
    const isRomanceGuardMode = Boolean(this.state.isRomanceGuardMode);
    const isPinGuardMode = Boolean(this.state.isPinGuardMode);
    const isEp2 = isCardMode || String(episode?.episode_id || '').trim() === '2';
    const isEp3 = isGovGuardMode || String(episode?.episode_id || '').trim() === '3';
    const isEp4 = isCarrierGuardMode || String(episode?.episode_id || '').trim() === '4';
    const isEp5 = isDialMode || String(episode?.episode_id || '').trim() === '5';
    const isEp6 = isFamilyGuardMode || String(episode?.episode_id || '').trim() === '6';
    const isEp7 = String(episode?.episode_id || '').trim() === '7';
    const isEp8 = String(episode?.episode_id || '').trim() === '8';
    const isEp9 = String(episode?.episode_id || '').trim() === '9';
    const isEp10 = isShopMode || String(episode?.episode_id || '').trim() === '10';
    const isEp11 = isVoiceGuardMode || String(episode?.episode_id || '').trim() === '11';
    const isEp12 = String(episode?.episode_id || '').trim() === '12';
    const isEp13 = String(episode?.episode_id || '').trim() === '13';
    const isEp14 = String(episode?.episode_id || '').trim() === '14';
    const isEp15 = isPinGuardMode || String(episode?.episode_id || '').trim() === '15';
    const clearAudio = isEp15
      ? PERFECT_CLEAR_AUDIO_EP15
      : isEp14
        ? PERFECT_CLEAR_AUDIO_EP14
        : isEp13
          ? PERFECT_CLEAR_AUDIO_EP13
          : isEp12
            ? PERFECT_CLEAR_AUDIO_EP12
            : isEp11
              ? PERFECT_CLEAR_AUDIO_EP11
              : isEp10
                ? PERFECT_CLEAR_AUDIO_EP10
                : isEp9
                  ? PERFECT_CLEAR_AUDIO_EP9
                  : isEp8
                    ? PERFECT_CLEAR_AUDIO_EP8
                  : isEp7
                    ? PERFECT_CLEAR_AUDIO_EP7
                  : isEp5
                    ? PERFECT_CLEAR_AUDIO_EP5
                    : isEp6
                      ? PERFECT_CLEAR_AUDIO_EP6
                      : isEp3
                      ? PERFECT_CLEAR_AUDIO_EP3
                      : isEp4
                        ? PERFECT_CLEAR_AUDIO_EP4
                        : isEp2
                        ? PERFECT_CLEAR_AUDIO_EP2
                        : PERFECT_CLEAR_AUDIO;

    const showcase = el('section', 'perfect-clear-showcase');
    showcase.setAttribute('aria-label', '全問正解の特別表彰');

    showcase.appendChild(
      el(
        'div',
        'perfect-clear-header',
        isDialMode
          ? '🎊 全問正解！#9110つながる・黄金の糸でんわをゲット！ 🎊'
          : isShopMode
            ? '🎊 全問正解！半額ワナ見抜きの黄金てんびんをゲット！ 🎊'
            : isCardMode
              ? '🎊 全問正解！カードうらめんのまほう鏡をゲット！ 🎊'
              : isGovGuardMode
                ? '🎊 全問正解！ほんもの市役所のまほう伝書バトをゲット！ 🎊'
                : isCarrierGuardMode
                  ? '🎊 全問正解！とまらないスマホの虹色アンテナをゲット！ 🎊'
                  : isFamilyGuardMode
                    ? '🎊 全問正解！家族の合言葉・ほっこり宝箱をゲット！ 🎊'
                    : isVoiceGuardMode
                      ? '🎊 全問正解！ほんものの声ききわけ・黄金の貝がらをゲット！ 🎊'
                      : isInvestGuardMode
                        ? isEp8
                          ? '🎊 全問正解！まぼろしグラフ見抜きの黄金そろばんをゲット！ 🎊'
                          : '🎊 全問正解！うまい話を見抜く・黄金のまねき猫をゲット！ 🎊'
                        : isSupportGuardMode
                          ? isEp9
                            ? '🎊 全問正解！しずかな森の魔法スイッチをゲット！ 🎊'
                            : '🎊 全問正解！遠隔ワナをシャットアウト・黄金のあんしん扉をゲット！ 🎊'
                          : isRomanceGuardMode
                            ? isEp7
                              ? '🎊 全問正解！おしゃべり縁側の茶柱をゲット！ 🎊'
                              : '🎊 全問正解！海のむこうを見通す・黄金の望遠鏡をゲット！ 🎊'
                            : isPinGuardMode
                              ? '🎊 全問正解！暗証とカードを守る・黄金のあんしん金庫をゲット！ 🎊'
                              : '🎊 全問正解！パーフェクトクリア！ 🎊'
      )
    );

    const stagesGrid = el('div', 'perfect-clear-stages');

    let stage1;
    if (isDialMode) {
      // Stage 1 (Ep 5): Collected digits -> #9110 Police Consultation Line Connected
      stage1 = el('div', 'perfect-stage-card dial-connect-stage');
      stage1.id = 'stage-dial-9110';
      stage1.appendChild(el('span', 'stage-badge', '📞 第一段：警察相談専用電話（#9110）開通 📞'));

      const chamber = el('div', 'dial-transform-chamber');
      const cluster = el('div', 'dial-parts-cluster');
      const row = el('div', 'dial-parts-row');
      const dialParts = this.state.dialParts || DIAL_9110_PARTS;
      const shownCount = Math.max(dialParts.length, dialCount || 0);
      dialParts.slice(0, shownCount).forEach((digit, idx) => {
        const keyTile = el('span', 'cluster-dial-key', digit);
        keyTile.style.setProperty('--dial-idx', String(idx));
        row.appendChild(keyTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '集めた数字パーツがつながり始めた…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'dial-connected-emblem');
      const rays = el('div', 'dial-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createDial9110ConnectedSvg());
      emblem.appendChild(el('span', 'dial-badge-tag', '📞 #9110 開通！（警察相談専用電話）'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'dial-connect-caption',
          '5つの数字パーツ「#」「9」「1」「1」「0」が揃い、『警察相談専用電話（#9110）』が開通しました！'
        )
      );
    } else if (isCardMode) {
      // Stage 1 (Ep 2): 5 Card Shield Parts -> Golden Card Shield
      stage1 = el('div', 'perfect-stage-card card-shield-stage');
      stage1.id = 'stage-golden-card-shield';
      stage1.appendChild(el('span', 'stage-badge', '🛡️ 第一段：黄金のカード防衛シールド 🛡️'));

      const chamber = el('div', 'card-transform-chamber');
      const cluster = el('div', 'card-parts-cluster');
      const row = el('div', 'card-parts-row');
      const cardParts = this.state.cardParts || CARD_SHIELD_PARTS;
      const shownCount = Math.max(cardParts.length, cardCount || 0);
      cardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-card-part', `✓ ${label}`);
        partTile.style.setProperty('--card-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの防衛パーツが黄金の盾に組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'card-shield-emblem');
      const rays = el('div', 'card-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenCardShieldSvg());
      emblem.appendChild(el('span', 'card-badge-tag', '🛡️ 黄金のカード防衛シールド 🛡️'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'card-shield-caption',
          '5つの防衛パーツ【発信元・急かし・URL・裏面確認・窓口電話】が揃い、大切なカードを守る『黄金のカード防衛シールド』が完成しました！'
        )
      );
    } else if (isGovGuardMode) {
      // Stage 1 (Ep 3): 4 Official Confirmation Stamps -> Golden Official Confirmation Seal
      stage1 = el('div', 'perfect-stage-card gov-shield-stage');
      stage1.id = 'stage-golden-gov-seal';
      stage1.appendChild(el('span', 'stage-badge', '🏛️ 第一段：黄金の公式確認印 🏛️'));

      const chamber = el('div', 'gov-transform-chamber');
      const cluster = el('div', 'gov-parts-cluster');
      const row = el('div', 'gov-parts-row');
      const govGuardParts = this.state.govGuardParts || GOV_GUARD_PARTS;
      const shownCount = Math.max(govGuardParts.length, govGuardCount || 0);
      govGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-gov-part', `✓ ${label}`);
        partTile.style.setProperty('--gov-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '4つの公式確認スタンプが黄金の公印に昇華した…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'gov-shield-emblem');
      const rays = el('div', 'gov-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenGovGuardSvg());
      emblem.appendChild(el('span', 'gov-badge-tag', '🏛️ 黄金の公式確認印 🏛️'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'gov-shield-caption',
          '4つの公式確認スタンプ【海外番号・急かし罠・偽URL・公式確認】が揃い、行政なりすましを見抜く『黄金の公式確認印』が授与されました！'
        )
      );
    } else if (isCarrierGuardMode) {
      // Stage 1 (Ep 4): 5 Carrier Guard Parts -> Golden Safe-Line Shield
      stage1 = el('div', 'perfect-stage-card carrier-shield-stage');
      stage1.id = 'stage-golden-carrier-shield';
      stage1.appendChild(el('span', 'stage-badge', '📶 第一段：黄金の安心回線シールド 📶'));

      const chamber = el('div', 'carrier-transform-chamber');
      const cluster = el('div', 'carrier-parts-cluster');
      const row = el('div', 'carrier-parts-row');
      const carrierGuardParts = this.state.carrierGuardParts || CARRIER_GUARD_PARTS;
      const shownCount = Math.max(carrierGuardParts.length, carrierGuardCount || 0);
      carrierGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-carrier-part', `✓ ${label}`);
        partTile.style.setProperty('--carrier-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの安心回線パーツが黄金の防衛シールドに昇華した…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'carrier-shield-emblem');
      const rays = el('div', 'carrier-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenCarrierGuardSvg());
      emblem.appendChild(el('span', 'carrier-badge-tag', '📶 黄金の安心回線シールド 📶'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'carrier-shield-caption',
          '5つの安心回線パーツ【海外番号・停止急かし・偽URL・リンク拒否・公式確認】が揃い、通信会社なりすましを見抜く『黄金の安心回線シールド』が授与されました！'
        )
      );
    } else if (isFamilyGuardMode) {
      // Stage 1 (Ep 6): 5 Family Guard Parts -> Golden Family Password Key
      stage1 = el('div', 'perfect-stage-card family-shield-stage');
      stage1.id = 'stage-golden-family-shield';
      stage1.appendChild(el('span', 'stage-badge', '🔑 第一段：黄金の合言葉キー 🔑'));

      const chamber = el('div', 'family-transform-chamber');
      const cluster = el('div', 'family-parts-cluster');
      const row = el('div', 'family-parts-row');
      const familyGuardParts = this.state.familyGuardParts || FAMILY_GUARD_PARTS;
      const shownCount = Math.max(familyGuardParts.length, familyGuardCount || 0);
      familyGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-family-part', `✓ ${label}`);
        partTile.style.setProperty('--family-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの合言葉パーツが黄金の合言葉キーに昇華した…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'family-shield-emblem');
      const rays = el('div', 'family-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenFamilyGuardSvg());
      emblem.appendChild(el('span', 'family-badge-tag', '🔑 黄金の合言葉キー 🔑'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'family-shield-caption',
          '5つの合言葉パーツ【新アカウント・親への口止め・他人名義口座・返信ストップ・合言葉確認】が揃い、家族なりすましを見抜く『黄金の合言葉キー』が授与されました！'
        )
      );
    } else if (isVoiceGuardMode) {
      // Stage 1 (Ep 11): 5 Voice Guard Parts -> Golden Voice Guard
      stage1 = el('div', 'perfect-stage-card voice-guard-stage');
      stage1.id = 'stage-golden-voice-guard';
      stage1.appendChild(el('span', 'stage-badge', '🎙️ 第一段：黄金のボイスガード 🎙️'));

      const chamber = el('div', 'voice-transform-chamber');
      const cluster = el('div', 'voice-parts-cluster');
      const row = el('div', 'voice-parts-row');
      const voiceGuardParts = this.state.voiceGuardParts || VOICE_GUARD_PARTS;
      const shownCount = Math.max(voiceGuardParts.length, voiceGuardCount || 0);
      voiceGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-voice-part', `✓ ${label}`);
        partTile.style.setProperty('--voice-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの声確認ガードが黄金の盾に組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'voice-guard-emblem');
      const rays = el('div', 'voice-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenVoiceGuardSvg());
      emblem.appendChild(el('span', 'voice-badge-tag', '🎙️ 黄金のボイスガード 🎙️'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'voice-guard-caption',
          '5つの声確認ガード【番号確認・急かし見破り・口止め拒否・別経路確認・窓口相談】が揃い、大切な家族と預金を守る『黄金のボイスガード』が完成しました！'
        )
      );
    } else if (isInvestGuardMode) {
      // Stage 1 (Ep 12): 5 Invest Guard Parts -> Golden Invest Shield
      stage1 = el('div', 'perfect-stage-card invest-guard-stage');
      stage1.id = 'stage-golden-invest-guard';
      stage1.appendChild(el('span', 'stage-badge', '🛡️ 第一段：黄金の資産防衛シールド 🛡️'));

      const chamber = el('div', 'invest-transform-chamber');
      const cluster = el('div', 'invest-parts-cluster');
      const row = el('div', 'invest-parts-row');
      const investGuardParts = this.state.investGuardParts || INVEST_GUARD_PARTS;
      const shownCount = Math.max(investGuardParts.length, investGuardCount || 0);
      investGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-invest-part', `✓ ${label}`);
        partTile.style.setProperty('--invest-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの資産ガードが黄金の盾に組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'invest-guard-emblem');
      const rays = el('div', 'invest-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenInvestGuardSvg());
      emblem.appendChild(el('span', 'invest-badge-tag', '🛡️ 黄金の資産防衛シールド 🛡️'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'invest-guard-caption',
          '5つの資産ガード【広告見破り・特別枠拒否・個人口座断・送金中止・窓口相談】が揃い、大切な老後の資金を守る『黄金の資産防衛シールド』が完成しました！'
        )
      );
    } else if (isSupportGuardMode) {
      // Stage 1 (Ep 13): 5 Support Guard Parts -> Golden Support Shield
      stage1 = el('div', 'perfect-stage-card support-guard-stage');
      stage1.id = 'stage-golden-support-guard';
      stage1.appendChild(el('span', 'stage-badge', '🛡️ 第一段：黄金のサポートシールド 🛡️'));

      const chamber = el('div', 'support-transform-chamber');
      const cluster = el('div', 'support-parts-cluster');
      const row = el('div', 'support-parts-row');
      const supportGuardParts = this.state.supportGuardParts || SUPPORT_GUARD_PARTS;
      const shownCount = Math.max(supportGuardParts.length, supportGuardCount || 0);
      supportGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-support-part', `✓ ${label}`);
        partTile.style.setProperty('--support-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つのサポートガードが黄金の盾に組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'support-guard-emblem');
      const rays = el('div', 'support-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenSupportGuardSvg());
      emblem.appendChild(el('span', 'support-badge-tag', '🛡️ 黄金のサポートシールド 🛡️'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'support-guard-caption',
          isEp9
            ? '5つのサポートガード【警告見破り・音に動じず・×・OK拒否・画面終了・再起動・相談】が揃い、大切なスマホとお金を守る『黄金のサポートシールド』が完成しました！'
            : '5つのサポートガード【警告見破り・遠隔拒否・電子マネー断・通話遮断・窓口相談】が揃い、大切なパソコンとお金を守る『黄金のサポートシールド』が完成しました！'
        )
      );
    } else if (isRomanceGuardMode) {
      // Stage 1 (Ep 14): 5 Romance Guard Parts -> Golden Heart Guard
      stage1 = el('div', 'perfect-stage-card romance-guard-stage');
      stage1.id = 'stage-golden-romance-guard';
      stage1.appendChild(el('span', 'stage-badge', '💖 第一段：黄金のハートガード 💖'));

      const chamber = el('div', 'romance-transform-chamber');
      const cluster = el('div', 'romance-parts-cluster');
      const row = el('div', 'romance-parts-row');
      const romanceGuardParts = this.state.romanceGuardParts || ROMANCE_GUARD_PARTS;
      const shownCount = Math.max(romanceGuardParts.length, romanceGuardCount || 0);
      romanceGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-romance-part', `✓ ${label}`);
        partTile.style.setProperty('--romance-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの見守りガードが黄金のハートに組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'romance-guard-emblem');
      const rays = el('div', 'romance-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenHeartGuardSvg());
      emblem.appendChild(el('span', 'romance-badge-tag', '💖 黄金のハートガード 💖'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'romance-guard-caption',
          `5つの見守りガード【${romanceGuardParts.join('・')}】が揃い、大切な資産と心を守る『黄金のハートガード』が完成しました！`
        )
      );
    } else if (isPinGuardMode) {
      // Stage 1 (Ep 15): 5 PIN Guard Parts -> Golden PIN Guard
      stage1 = el('div', 'perfect-stage-card pin-guard-stage');
      stage1.id = 'stage-golden-pin-guard';
      stage1.appendChild(el('span', 'stage-badge', '🔐 第一段：黄金の暗証ガード 🔐'));

      const chamber = el('div', 'pin-transform-chamber');
      const cluster = el('div', 'pin-parts-cluster');
      const row = el('div', 'pin-parts-row');
      const pinGuardParts = this.state.pinGuardParts || PIN_GUARD_PARTS;
      const shownCount = Math.max(pinGuardParts.length, pinGuardCount || 0);
      pinGuardParts.slice(0, shownCount).forEach((label, idx) => {
        const partTile = el('span', 'cluster-pin-part', `✓ ${label}`);
        partTile.style.setProperty('--pin-part-idx', String(idx));
        row.appendChild(partTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つの防犯ガードが黄金の鍵に組み上がった…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'pin-guard-emblem');
      const rays = el('div', 'pin-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenPinGuardSvg());
      emblem.appendChild(el('span', 'pin-badge-tag', '🔐 黄金の暗証ガード 🔐'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'pin-guard-caption',
          '5つの防犯ガード【発信元・カード死守・暗証厳守・通話遮断・110確認】が揃い、大切なカードと暗証番号を守る『黄金の暗証ガード』が完成しました！'
        )
      );
    } else if (isShopMode) {
      // Stage 1 (Ep 10): 5 Shop Check Stamps -> Golden Loupe
      stage1 = el('div', 'perfect-stage-card shop-loupe-stage');
      stage1.id = 'stage-golden-loupe';
      stage1.appendChild(el('span', 'stage-badge', '🔍 第一段：黄金の目利きルーペ 🔍'));

      const chamber = el('div', 'shop-transform-chamber');
      const cluster = el('div', 'shop-stamps-cluster');
      const row = el('div', 'shop-stamps-row');
      const shopStamps = this.state.shopStamps || SHOP_CHECK_STAMPS;
      const shownCount = Math.max(shopStamps.length, shopCount || 0);
      shopStamps.slice(0, shownCount).forEach((label, idx) => {
        const stampTile = el('span', 'cluster-shop-stamp', `✓ ${label}`);
        stampTile.style.setProperty('--stamp-idx', String(idx));
        row.appendChild(stampTile);
      });
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '5つのチェック印が黄金に輝きだした…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'shop-loupe-emblem');
      const rays = el('div', 'shop-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenLoupeSvg());
      emblem.appendChild(el('span', 'shop-badge-tag', '✨ 黄金の目利きルーペ ✨'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'shop-loupe-caption',
          '5つのチェック印【価格・表記・支払・会社・相談】が揃い、偽通販サイトを見抜く『黄金の目利きルーペ』が誕生しました！'
        )
      );
    } else {
      // Stage 1: Red Apples -> Glittering Golden Apple
      stage1 = el('div', 'perfect-stage-card golden-apple-stage');
      stage1.id = 'stage-golden-apple';
      stage1.appendChild(el('span', 'stage-badge', '✨ 第一段：黄金のリンゴ ✨'));

      const chamber = el('div', 'apple-transform-chamber');

      const cluster = el('div', 'red-apples-cluster');
      const row = el('div', 'red-apples-row');
      const displayApples = Math.max(1, appleCount);
      for (let i = 0; i < displayApples; i++) {
        const appleIcon = el('span', 'cluster-apple', '🍎');
        appleIcon.style.setProperty('--apple-idx', String(i));
        row.appendChild(appleIcon);
      }
      cluster.appendChild(row);
      cluster.appendChild(
        el('p', 'cluster-status', '集めたリンゴがキラキラと輝きだした…！')
      );
      chamber.appendChild(cluster);

      const emblem = el('div', 'golden-apple-emblem');
      const rays = el('div', 'golden-rays');
      rays.setAttribute('aria-hidden', 'true');
      emblem.appendChild(rays);

      const sparkleLayer = el('div', 'sparkle-layer');
      sparkleLayer.setAttribute('aria-hidden', 'true');
      ['✨', '★', '✨', '✦', '✨'].forEach((symbol, idx) => {
        sparkleLayer.appendChild(el('span', `sparkle sp-${idx + 1}`, symbol));
      });
      emblem.appendChild(sparkleLayer);
      emblem.appendChild(createGoldenAppleSvg());
      emblem.appendChild(el('span', 'golden-badge-tag', '✨ 黄金のリンゴ ✨'));
      chamber.appendChild(emblem);

      stage1.appendChild(chamber);
      stage1.appendChild(
        el(
          'p',
          'golden-apple-caption',
          this.state.isAppleMode
            ? `集めた ${displayApples} 個のリンゴが、まばゆく輝く『黄金のリンゴ』に変化しました！`
            : '全問正解の証『黄金のリンゴ』が誕生しました！'
        )
      );
    }
    stagesGrid.appendChild(stage1);

    // Stage 2: Original Ep 1 Scroll of Mastery / Ep 2-15 Story-connected Keepsakes
    let stage2;
    if (isDialMode) {
      stage2 = el('div', 'perfect-stage-card certificate-stage');
      stage2.id = 'stage-police-certificate';
      stage2.appendChild(el('span', 'stage-badge', '☎️ 第二段：#9110つながる・黄金の糸でんわ'));

      const cert = el('div', 'police-certificate');
      const certBody = el('div', 'cert-body');
      const certInner = el('div', 'cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '☎️'));
      certInner.appendChild(el('p', 'cert-kicker', 'もしも帖 そよかぜの丘'));
      certInner.appendChild(el('h3', 'cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'cert-ribbon', '#9110つながる・黄金の糸でんわ｜ニセ警察を切って正しい相談先へ・ほっと安心'));
      certInner.appendChild(
        el(
          'p',
          'cert-text',
          '第5話「あなたに逮捕状が出ています」で、ニセ警察官のビデオ通話を切って、正しい相談先（#9110）へつなげられた記念に贈ります。困ったときはこの黄金の糸でんわを思い出して、ひと呼吸！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'cert-footer');
      certFooter.appendChild(el('span', 'cert-signer', 'もしも帖 そよかぜの丘'));
      certFooter.appendChild(el('span', 'cert-hanko', 'ほっこり'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isCardMode) {
      stage2 = el('div', 'perfect-stage-card card-cert-stage');
      stage2.id = 'stage-card-certificate';
      stage2.appendChild(el('span', 'stage-badge', '🔎 第二段：カードうらめんのまほう鏡'));

      const cert = el('div', 'card-certificate');
      const certBody = el('div', 'card-cert-body');
      const certInner = el('div', 'card-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '🔎'));
      certInner.appendChild(el('p', 'card-cert-kicker', 'もしも帖 ほっこり応援隊'));
      certInner.appendChild(el('h3', 'card-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'card-cert-ribbon', 'カードうらめんのまほう鏡｜うらめん確認・見抜き名人のしるし'));
      certInner.appendChild(
        el(
          'p',
          'card-cert-text',
          '第2話「あなたのカードが使われました」で、通知のリンクを開かずに、自分のカード裏面の電話番号へ確かめられた記念に贈ります。うらめんを見ればいつでも安心！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'card-cert-footer');
      certFooter.appendChild(el('span', 'card-cert-signer', 'もしも帖 ほっこり応援隊'));
      certFooter.appendChild(el('span', 'card-cert-hanko', 'にっこり'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isGovGuardMode) {
      stage2 = el('div', 'perfect-stage-card gov-cert-stage');
      stage2.id = 'stage-gov-certificate';
      stage2.appendChild(el('span', 'stage-badge', '🕊️ 第二段：ほんもの市役所のまほう伝書バト'));

      const cert = el('div', 'gov-certificate');
      const certBody = el('div', 'gov-cert-body');
      const certInner = el('div', 'gov-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '🕊️'));
      certInner.appendChild(el('p', 'gov-cert-kicker', 'もしも帖 おひさま広場'));
      certInner.appendChild(el('h3', 'gov-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'gov-cert-ribbon', 'ほんもの市役所のまほう伝書バト｜公式へ直接たずねる・安心のつばさ'));
      certInner.appendChild(
        el(
          'p',
          'gov-cert-text',
          '第3話「消えた給付金の案内」で、今日中という急かしに飛びつかず、市役所の公式ホームページや代表電話へ直接たずねられた記念に贈ります。安心のつばさがいつもそばに！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'gov-cert-footer');
      certFooter.appendChild(el('span', 'gov-cert-signer', 'もしも帖 おひさま広場'));
      certFooter.appendChild(el('span', 'gov-cert-hanko', 'はなまる'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isCarrierGuardMode) {
      stage2 = el('div', 'perfect-stage-card carrier-cert-stage');
      stage2.id = 'stage-carrier-certificate';
      stage2.appendChild(el('span', 'stage-badge', '📡 第二段：とまらないスマホの虹色アンテナ'));

      const cert = el('div', 'carrier-certificate');
      const certBody = el('div', 'carrier-cert-body');
      const certInner = el('div', 'carrier-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '📡'));
      certInner.appendChild(el('p', 'carrier-cert-kicker', 'もしも帖 虹色の丘'));
      certInner.appendChild(el('h3', 'carrier-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'carrier-cert-ribbon', 'とまらないスマホの虹色アンテナ｜あせらず公式確認・つながる安心'));
      certInner.appendChild(
        el(
          'p',
          'carrier-cert-text',
          '第4話「明日、スマホが止まる？」で、未納の急かしや偽リンクに触れず、公式のマイページや正規窓口で確かめられた記念に贈ります。虹色アンテナで今日もつながる安心！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'carrier-cert-footer');
      certFooter.appendChild(el('span', 'carrier-cert-signer', 'もしも帖 虹色の丘'));
      certFooter.appendChild(el('span', 'carrier-cert-hanko', 'あんしん'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isFamilyGuardMode) {
      stage2 = el('div', 'perfect-stage-card family-cert-stage');
      stage2.id = 'stage-family-certificate';
      stage2.appendChild(el('span', 'stage-badge', '🎁 第二段：家族の合言葉・ほっこり宝箱'));

      const cert = el('div', 'family-certificate');
      const certBody = el('div', 'family-cert-body');
      const certInner = el('div', 'family-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '🎁'));
      certInner.appendChild(el('p', 'family-cert-kicker', 'もしも帖 陽だまり広場'));
      certInner.appendChild(el('h3', 'family-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'family-cert-ribbon', '家族の合言葉・ほっこり宝箱｜合言葉でしか開かない・孫との絆'));
      certInner.appendChild(
        el(
          'p',
          'family-cert-text',
          '第6話「孫からの緊急メッセージ」で、あわてずいつもの電話番号と家族の合言葉で確かめられた記念に贈ります。合言葉でしか開かない、家族の絆の宝箱です！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'family-cert-footer');
      certFooter.appendChild(el('span', 'family-cert-signer', 'もしも帖 陽だまり広場'));
      certFooter.appendChild(el('span', 'family-cert-hanko', 'ぬくもり'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isVoiceGuardMode) {
      stage2 = el('div', 'perfect-stage-card voice-cert-stage');
      stage2.id = 'stage-voice-certificate';
      stage2.appendChild(el('span', 'stage-badge', '🐚 第二段：ほんものの声ききわけ・黄金の貝がら'));

      const cert = el('div', 'voice-certificate');
      const certBody = el('div', 'voice-cert-body');
      const certInner = el('div', 'voice-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '🐚'));
      certInner.appendChild(el('p', 'voice-cert-kicker', 'もしも帖 しおかぜ浜辺'));
      certInner.appendChild(el('h3', 'voice-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'voice-cert-ribbon', 'ほんものの声ききわけ・黄金の貝がら｜そっくりAI音声に惑わされない・確かめる耳'));
      certInner.appendChild(
        el(
          'p',
          'voice-cert-text',
          '第11話「私の耳が嘘をつくはずない」で、そっくりな声の急かしに流されず、一度電話を切って別の連絡先で確かめられた記念に贈ります。ほんものの声がひびく黄金の貝がらです！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'voice-cert-footer');
      certFooter.appendChild(el('span', 'voice-cert-signer', 'もしも帖 しおかぜ浜辺'));
      certFooter.appendChild(el('span', 'voice-cert-hanko', 'ほっこり'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isInvestGuardMode) {
      stage2 = el('div', 'perfect-stage-card invest-cert-stage');
      stage2.id = 'stage-invest-certificate';
      stage2.appendChild(
        el(
          'span',
          'stage-badge',
          isEp8
            ? '🧮 第二段：まぼろしグラフ見抜きの黄金そろばん'
            : '🐱 第二段：うまい話を見抜く・黄金のまねき猫'
        )
      );

      const cert = el('div', 'invest-certificate');
      const certBody = el('div', 'invest-cert-body');
      const certInner = el('div', 'invest-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', isEp8 ? '🧮' : '🐱'));
      certInner.appendChild(
        el('p', 'invest-cert-kicker', isEp8 ? 'もしも帖 こもれび工房' : 'もしも帖 ふくふく横丁')
      );
      certInner.appendChild(el('h3', 'invest-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(
        el(
          'p',
          'invest-cert-ribbon',
          isEp8
            ? 'まぼろしグラフ見抜きの黄金そろばん｜偽の資産画面に惑わされない・堅実のしるし'
            : 'うまい話を見抜く・黄金のまねき猫｜「特別枠」の罠をひらりとかわす・福のしるし'
        )
      );
      certInner.appendChild(
        el(
          'p',
          'invest-cert-text',
          isEp8
            ? '第8話「増え続ける謎の資産」で、偽の利益画面や出金手数料の要求に惑わされず、きっぱり断って相談窓口へ確かめられた記念に贈ります。堅実な黄金そろばんが毎日を見守ります！'
            : '第12話「選ばれた私だけの特別枠」で、「あなただけの特別枠」といううまい話や今日中の急かしをひらりとかわした記念に贈ります。黄金のまねき猫が本物の福を招きます！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'invest-cert-footer');
      certFooter.appendChild(
        el('span', 'invest-cert-signer', isEp8 ? 'もしも帖 こもれび工房' : 'もしも帖 ふくふく横丁')
      );
      certFooter.appendChild(el('span', 'invest-cert-hanko', isEp8 ? 'きらり' : 'たいせつ'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isSupportGuardMode) {
      stage2 = el('div', 'perfect-stage-card support-cert-stage');
      stage2.id = 'stage-support-certificate';
      stage2.appendChild(
        el(
          'span',
          'stage-badge',
          isEp9
            ? '🔘 第二段：しずかな森の魔法スイッチ'
            : '🚪 第二段：遠隔ワナをシャットアウト・黄金のあんしん扉'
        )
      );

      const cert = el('div', 'support-certificate');
      const certBody = el('div', 'support-cert-body');
      const certInner = el('div', 'support-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', isEp9 ? '🔘' : '🚪'));
      certInner.appendChild(
        el('p', 'support-cert-kicker', isEp9 ? 'もしも帖 しずかな森' : 'もしも帖 ほっと工房')
      );
      certInner.appendChild(el('h3', 'support-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(
        el(
          'p',
          'support-cert-ribbon',
          isEp9
            ? 'しずかな森の魔法スイッチ｜偽の警告音を冷静オフ・あわてない達人'
            : '遠隔ワナをシャットアウト・黄金のあんしん扉｜遠隔操作も電子マネーも通さない・鉄壁のしるし'
        )
      );
      certInner.appendChild(
        el(
          'p',
          'support-cert-text',
          isEp9
            ? '第9話「突然鳴り出した警告音」で、びっくりする音や偽警告に押されず、「×」や「OK」に触れずに画面を閉じられた記念に贈ります。あわてない心を守る魔法のスイッチです！'
            : '第13話「画面の警告と救世主」で、遠隔操作や電子マネー購入の指示を通さず、すぐ電話を切って相談できた記念に贈ります。怪しい誘いをぴしゃりと閉じる黄金のあんしん扉です！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'support-cert-footer');
      certFooter.appendChild(
        el('span', 'support-cert-signer', isEp9 ? 'もしも帖 しずかな森' : 'もしも帖 ほっと工房')
      );
      certFooter.appendChild(el('span', 'support-cert-hanko', isEp9 ? 'ゆったり' : 'ひと息'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isRomanceGuardMode) {
      stage2 = el('div', 'perfect-stage-card romance-cert-stage');
      stage2.id = 'stage-romance-certificate';
      stage2.appendChild(
        el(
          'span',
          'stage-badge',
          isEp7
            ? '🍵 第二段：おしゃべり縁側の茶柱'
            : '🔭 第二段：海のむこうを見通す・黄金の望遠鏡'
        )
      );

      const cert = el('div', 'romance-certificate');
      const certBody = el('div', 'romance-cert-body');
      const certInner = el('div', 'romance-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', isEp7 ? '🍵' : '🔭'));
      certInner.appendChild(
        el('p', 'romance-cert-kicker', isEp7 ? 'もしも帖 陽だまり縁側' : 'もしも帖 星あかりの丘')
      );
      certInner.appendChild(el('h3', 'romance-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(
        el(
          'p',
          'romance-cert-ribbon',
          isEp7
            ? 'おしゃべり縁側の茶柱｜身近な人に相談できた・幸運のしるし'
            : '海のむこうを見通す・黄金の望遠鏡｜会ったことのない相手の送金ワナを見抜く・澄んだ瞳'
        )
      );
      certInner.appendChild(
        el(
          'p',
          'romance-cert-text',
          isEp7
            ? '第7話「優しいあの人の秘密」で、やさしい言葉につけ込むお願いに立ち止まり、信頼できる友人や身近な相談先と話せた記念に贈ります。縁側のおしゃべりみたいな幸運の茶柱です！'
            : '第14話「二人の未来という罠」で、会ったことのない相手からの「税関手数料を立て替えて」という頼みを見抜き、周囲へ相談できた記念に贈ります。遠くの嘘も見通す黄金の望遠鏡です！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'romance-cert-footer');
      certFooter.appendChild(
        el('span', 'romance-cert-signer', isEp7 ? 'もしも帖 陽だまり縁側' : 'もしも帖 星あかりの丘')
      );
      certFooter.appendChild(el('span', 'romance-cert-hanko', isEp7 ? 'やさしさ' : 'あたたか'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isPinGuardMode) {
      stage2 = el('div', 'perfect-stage-card pin-cert-stage');
      stage2.id = 'stage-pin-certificate';
      stage2.appendChild(el('span', 'stage-badge', '👑 第二段：暗証とカードを守る・黄金のあんしん金庫'));

      const cert = el('div', 'pin-certificate');
      const certBody = el('div', 'pin-cert-body');
      const certInner = el('div', 'pin-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '👑'));
      certInner.appendChild(el('p', 'pin-cert-kicker', 'もしも帖 ほっこり応援隊'));
      certInner.appendChild(el('h3', 'pin-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'pin-cert-ribbon', '暗証とカードを守る・黄金のあんしん金庫｜全15話のゴール・暗証番号もカードも絶対死守'));
      certInner.appendChild(
        el(
          'p',
          'pin-cert-text',
          '第15話「偽りの正義と暗証番号」で、カードも暗証番号もしっかり守り抜き、落ち着いて110番・#9110へ確認できた記念に贈ります。全15話のゴールを祝う黄金のあんしん金庫です！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'pin-cert-footer');
      certFooter.appendChild(el('span', 'pin-cert-signer', 'もしも帖 ほっこり応援隊'));
      certFooter.appendChild(el('span', 'pin-cert-hanko', 'あっぱれ'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else if (isShopMode) {
      stage2 = el('div', 'perfect-stage-card shop-cert-stage');
      stage2.id = 'stage-shop-certificate';
      stage2.appendChild(el('span', 'stage-badge', '⚖️ 第二段：半額ワナ見抜きの黄金てんびん'));

      const cert = el('div', 'shop-certificate');
      const certBody = el('div', 'shop-cert-body');
      const certInner = el('div', 'shop-cert-inner');
      certInner.appendChild(el('div', 'cert-crest', '⚖️'));
      certInner.appendChild(el('p', 'shop-cert-kicker', 'もしも帖 お買い物びより広場'));
      certInner.appendChild(el('h3', 'shop-cert-heading', 'ほっこりごほうび'));
      certInner.appendChild(el('p', 'shop-cert-ribbon', '半額ワナ見抜きの黄金てんびん｜うますぎる半額を見抜く・目利きのしるし'));
      certInner.appendChild(
        el(
          'p',
          'shop-cert-text',
          '第10話「半額セールの落とし穴」で、うますぎる50%OFFや個人名義振込の違和感を見抜き、落ち着いて確かめられた記念に贈ります。ほんものとニセモノを見抜く黄金てんびんです！'
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        certInner.appendChild(
          el('div', 'cert-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      const certFooter = el('div', 'shop-cert-footer');
      certFooter.appendChild(el('span', 'shop-cert-signer', 'もしも帖 お買い物びより広場'));
      certFooter.appendChild(el('span', 'shop-cert-hanko', 'ひらめき'));
      certInner.appendChild(certFooter);
      certBody.appendChild(certInner);
      cert.appendChild(certBody);
      stage2.appendChild(cert);
    } else {
      stage2 = el('div', 'perfect-stage-card scroll-stage');
      stage2.id = 'stage-master-scroll';
      stage2.appendChild(el('span', 'stage-badge', '📜 第二段：免許皆伝の巻物（称号）'));

      const scroll = el('div', 'master-scroll');
      const createRoller = (pos) => {
        const roller = el('div', `scroll-roller scroll-roller-${pos}`);
        roller.appendChild(el('span', 'roller-cap'));
        roller.appendChild(el('span', 'roller-rod'));
        roller.appendChild(el('span', 'roller-cap'));
        return roller;
      };
      scroll.appendChild(createRoller('top'));

      const scrollBody = el('div', 'scroll-body');
      const scrollInner = el('div', 'scroll-inner');
      scrollInner.appendChild(el('div', 'scroll-hanko', '皆伝'));
      scrollInner.appendChild(el('p', 'scroll-kicker', '称号授与'));
      scrollInner.appendChild(el('h3', 'scroll-heading', '免許皆伝'));
      scrollInner.appendChild(
        el(
          'p',
          'scroll-title-ribbon',
          this.state.isAppleMode
            ? '「詐欺見抜き師・壱の巻」'
            : isEp5
              ? '「ニセ警官見抜き師・#9110開通」'
              : `「スマホ見守り達人・第${episode.episode_id}巻」`
        )
      );
      scrollInner.appendChild(
        el(
          'p',
          'scroll-inscription',
          `第${episode.episode_id}話「${episode.episode_title}」全問正解の証として、この巻物を授与する。`
        )
      );
      if (totalClues > 0 && discoveredCount >= totalClues) {
        scrollInner.appendChild(
          el('div', 'scroll-clue-seal', `★ 怪しいサイン完全発見（${totalClues}/${totalClues}）`)
        );
      }
      scrollBody.appendChild(scrollInner);
      scroll.appendChild(scrollBody);
      scroll.appendChild(createRoller('bottom'));
      stage2.appendChild(scroll);
    }

    stagesGrid.appendChild(stage2);
    showcase.appendChild(stagesGrid);

    const runPerfectSequence = (playAudio) => {
      this.clearEffectTimers();
      stage1.classList.remove('is-transformed');
      stage2.classList.remove('is-unfurled');
      void showcase.offsetWidth;

      if (playAudio && this.speechPlayer.enabled) {
        this.speechPlayer.playAudioFile(clearAudio.audio, {
          fallbackText: clearAudio.speech,
          fallbackSpeaker: '称賛',
        });
      }

      const t1 = setTimeout(() => {
        stage1.classList.add('is-transformed');
      }, 850);
      const t2 = setTimeout(() => {
        stage2.classList.add('is-unfurled');
      }, 1050);
      this._effectTimers.push(t1, t2);
    };

    const replayBtn = el(
      'button',
      'btn btn-secondary btn-medium perfect-replay-btn',
      isDialMode
        ? '🔁 #9110開通＆黄金の糸でんわの演出をもういちど見る'
        : isShopMode
          ? '🔁 黄金のルーペ＆黄金てんびんの演出をもういちど見る'
          : isCardMode
            ? '🔁 黄金のシールド＆まほう鏡の演出をもういちど見る'
            : isGovGuardMode
              ? '🔁 黄金の確認印＆まほう伝書バトの演出をもういちど見る'
              : isCarrierGuardMode
                ? '🔁 黄金の安心回線シールド＆虹色アンテナの演出をもういちど見る'
                : isFamilyGuardMode
                  ? '🔁 黄金の合言葉キー＆ほっこり宝箱の演出をもういちど見る'
                  : isVoiceGuardMode
                    ? '🔁 黄金のボイスガード＆黄金の貝がらの演出をもういちど見る'
                    : isInvestGuardMode
                      ? isEp8
                        ? '🔁 黄金の資産防衛シールド＆黄金そろばんの演出をもういちど見る'
                        : '🔁 黄金の資産防衛シールド＆黄金のまねき猫の演出をもういちど見る'
                      : isSupportGuardMode
                        ? isEp9
                          ? '🔁 黄金のサポートシールド＆魔法スイッチの演出をもういちど見る'
                          : '🔁 黄金のサポートシールド＆黄金のあんしん扉の演出をもういちど見る'
                        : isRomanceGuardMode
                          ? isEp7
                            ? '🔁 黄金のハートガード＆縁側の茶柱の演出をもういちど見る'
                            : '🔁 黄金のハートガード＆黄金の望遠鏡の演出をもういちど見る'
                          : isPinGuardMode
                            ? '🔁 黄金の暗証ガード＆黄金のあんしん金庫の演出をもういちど見る'
                            : '🔁 黄金のリンゴ＆巻物の演出をもういちど見る'
    );
    replayBtn.id = 'btn-replay-perfect-fx';
    replayBtn.type = 'button';
    replayBtn.addEventListener('click', () => runPerfectSequence(true));
    showcase.appendChild(replayBtn);

    runPerfectSequence(autoSpeak);
    return showcase;
  }

  /**
   * Render color-coded completion summary, score, learning tip, and official helplines.
   * @param {Record<string, string>} scene
   * @param {{ autoSpeak?: boolean }} [options]
   */
  renderResultScene(scene, { autoSpeak = false } = {}) {
    const { episode, discoveredClues, totalClues, actionScore, maxActionScore } = this.state;
    const evalResult = evaluateResultLevel(actionScore, maxActionScore);
    const isPerfectClear = this._isPerfectClear();
    const appleCount = this.state.earnedAppleIds.size;
    const cardGoal = (this.state.cardParts || CARD_SHIELD_PARTS).length;
    const cardCount = Math.min(cardGoal, this.state.earnedCardIds.size);
    const govGuardGoal = (this.state.govGuardParts || GOV_GUARD_PARTS).length;
    const govGuardCount = Math.min(govGuardGoal, this.state.earnedGovGuardIds.size);
    const carrierGuardGoal = (this.state.carrierGuardParts || CARRIER_GUARD_PARTS).length;
    const carrierGuardCount = Math.min(carrierGuardGoal, this.state.earnedCarrierGuardIds.size);
    const familyGuardGoal = (this.state.familyGuardParts || FAMILY_GUARD_PARTS).length;
    const familyGuardCount = Math.min(familyGuardGoal, this.state.earnedFamilyGuardIds.size);
    const dialGoal = (this.state.dialParts || DIAL_9110_PARTS).length;
    const dialCount = Math.min(dialGoal, this.state.earnedDialIds.size);
    const shopGoal = (this.state.shopStamps || SHOP_CHECK_STAMPS).length;
    const shopCount = Math.min(shopGoal, this.state.earnedShopIds.size);
    const voiceGuardGoal = (this.state.voiceGuardParts || VOICE_GUARD_PARTS).length;
    const voiceGuardCount = Math.min(voiceGuardGoal, this.state.earnedVoiceGuardIds.size);
    const investGuardGoal = (this.state.investGuardParts || INVEST_GUARD_PARTS).length;
    const investGuardCount = Math.min(investGuardGoal, this.state.earnedInvestGuardIds.size);
    const supportGuardGoal = (this.state.supportGuardParts || SUPPORT_GUARD_PARTS).length;
    const supportGuardCount = Math.min(supportGuardGoal, this.state.earnedSupportGuardIds.size);
    const romanceGuardGoal = (this.state.romanceGuardParts || ROMANCE_GUARD_PARTS).length;
    const romanceGuardCount = Math.min(romanceGuardGoal, this.state.earnedRomanceGuardIds.size);
    const pinGuardGoal = (this.state.pinGuardParts || PIN_GUARD_PARTS).length;
    const pinGuardCount = Math.min(pinGuardGoal, this.state.earnedPinGuardIds.size);
    this.callbacks.onEpisodeComplete?.({
      episodeId: String(episode.episode_id || '').trim(),
      cleared: true,
      rewardMode: this.state.rewardMode,
      apples: appleCount,
      appleGoal: this.state.isAppleMode ? this.state.appleGoal : 0,
      cardCount,
      cardGoal: this.state.isCardMode ? cardGoal : 0,
      govGuardCount,
      govGuardGoal: this.state.isGovGuardMode ? govGuardGoal : 0,
      carrierGuardCount,
      carrierGuardGoal: this.state.isCarrierGuardMode ? carrierGuardGoal : 0,
      familyGuardCount,
      familyGuardGoal: this.state.isFamilyGuardMode ? familyGuardGoal : 0,
      dialCount,
      dialGoal: this.state.isDialMode ? dialGoal : 0,
      shopCount,
      shopGoal: this.state.isShopMode ? shopGoal : 0,
      voiceGuardCount,
      voiceGuardGoal: this.state.isVoiceGuardMode ? voiceGuardGoal : 0,
      investGuardCount,
      investGuardGoal: this.state.isInvestGuardMode ? investGuardGoal : 0,
      supportGuardCount,
      supportGuardGoal: this.state.isSupportGuardMode ? supportGuardGoal : 0,
      romanceGuardCount,
      romanceGuardGoal: this.state.isRomanceGuardMode ? romanceGuardGoal : 0,
      pinGuardCount,
      pinGuardGoal: this.state.isPinGuardMode ? pinGuardGoal : 0,
      isAppleMode: Boolean(this.state.isAppleMode),
      perfect: isPerfectClear,
      resultLevel: evalResult.level,
    });
    const card = el('section', `card novel-result-card result-level-${evalResult.level}`);

    card.appendChild(el('div', 'result-verdict-badge', evalResult.badge));

    const verdictBanner = el('div', 'result-verdict-banner');
    verdictBanner.appendChild(el('p', 'result-verdict-text', evalResult.summary));
    card.appendChild(verdictBanner);

    card.appendChild(el('h2', 'result-title', `第${episode.episode_id}話「${episode.episode_title}」結果`));

    if (isPerfectClear) {
      card.appendChild(
        this._createPerfectClearShowcase({
          episode,
          appleCount,
          cardCount,
          govGuardCount,
    carrierGuardCount,
          familyGuardCount,
          dialCount,
          shopCount,
          voiceGuardCount,
          investGuardCount,
          supportGuardCount,
          romanceGuardCount,
          pinGuardCount,
          discoveredCount: discoveredClues.size,
          totalClues,
          autoSpeak,
        })
      );
    } else if (this.state.isCardMode) {
      const earnedLabels = (this.state.cardParts || CARD_SHIELD_PARTS)
        .slice(0, cardCount)
        .map((l) => `【${l}】`)
        .join('');
      const cardBox = el('div', 'card-result-summary');
      cardBox.appendChild(
        el(
          'p',
          'card-result-count',
          cardCount > 0
            ? `🛡️ 今回集めた防衛パーツ：${cardCount} / ${cardGoal} パーツ（${earnedLabels}）`
            : `🛡️ 今回集めた防衛パーツ：0 / ${cardGoal} パーツ`
        )
      );
      cardBox.appendChild(
        el(
          'p',
          'card-result-hint',
          '防衛パーツ【発信元】【急かし】【URL】【裏面確認】【窓口電話】の5つをすべて集めて全問正解すると、『黄金のカード防衛シールド』と『カードうらめんのまほう鏡』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(cardBox);
    } else if (this.state.isGovGuardMode) {
      const earnedLabels = (this.state.govGuardParts || GOV_GUARD_PARTS)
        .slice(0, govGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const govBox = el('div', 'gov-result-summary');
      govBox.appendChild(
        el(
          'p',
          'gov-result-count',
          govGuardCount > 0
            ? `🏛️ 今回集めた公式確認スタンプ：${govGuardCount} / ${govGuardGoal} 印（${earnedLabels}）`
            : `🏛️ 今回集めた公式確認スタンプ：0 / ${govGuardGoal} 印`
        )
      );
      govBox.appendChild(
        el(
          'p',
          'gov-result-hint',
          '公式確認スタンプ【海外番号】【急かし罠】【偽URL】【公式確認】の4つをすべて集めて全問正解すると、『黄金の公式確認印』と『ほんもの市役所のまほう伝書バト』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(govBox);
    } else if (this.state.isCarrierGuardMode) {
      const earnedLabels = (this.state.carrierGuardParts || CARRIER_GUARD_PARTS)
        .slice(0, carrierGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const carrierBox = el('div', 'carrier-result-summary');
      carrierBox.appendChild(
        el(
          'p',
          'carrier-result-count',
          carrierGuardCount > 0
            ? `📶 今回集めた安心回線パーツ：${carrierGuardCount} / ${carrierGuardGoal} パーツ（${earnedLabels}）`
            : `📶 今回集めた安心回線パーツ：0 / ${carrierGuardGoal} パーツ`
        )
      );
      carrierBox.appendChild(
        el(
          'p',
          'carrier-result-hint',
          '安心回線パーツ【海外番号】【停止急かし】【偽URL】【リンク拒否】【公式確認】の5つをすべて集めて全問正解すると、『黄金の安心回線シールド』と『とまらないスマホの虹色アンテナ』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(carrierBox);
    } else if (this.state.isFamilyGuardMode) {
      const earnedLabels = (this.state.familyGuardParts || FAMILY_GUARD_PARTS)
        .slice(0, familyGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const familyBox = el('div', 'family-result-summary');
      familyBox.appendChild(
        el(
          'p',
          'family-result-count',
          familyGuardCount > 0
            ? `🔑 今回集めた合言葉パーツ：${familyGuardCount} / ${familyGuardGoal} パーツ（${earnedLabels}）`
            : `🔑 今回集めた合言葉パーツ：0 / ${familyGuardGoal} パーツ`
        )
      );
      familyBox.appendChild(
        el(
          'p',
          'family-result-hint',
          '合言葉パーツ【新アカウント】【親への口止め】【他人名義口座】【返信ストップ】【合言葉確認】の5つをすべて集めて全問正解すると、『黄金の合言葉キー』と『家族の合言葉・ほっこり宝箱』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(familyBox);
    } else if (this.state.isVoiceGuardMode) {
      const earnedLabels = (this.state.voiceGuardParts || VOICE_GUARD_PARTS)
        .slice(0, voiceGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const voiceBox = el('div', 'voice-result-summary');
      voiceBox.appendChild(
        el(
          'p',
          'voice-result-count',
          voiceGuardCount > 0
            ? `🎙️ 今回集めた声確認ガード：${voiceGuardCount} / ${voiceGuardGoal} ガード（${earnedLabels}）`
            : `🎙️ 今回集めた声確認ガード：0 / ${voiceGuardGoal} ガード`
        )
      );
      voiceBox.appendChild(
        el(
          'p',
          'voice-result-hint',
          '声確認ガード【番号確認】【急かし見破り】【口止め拒否】【別経路確認】【窓口相談】の5つをすべて集めて全問正解すると、『黄金のボイスガード』と『ほんものの声ききわけ・黄金の貝がら』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(voiceBox);
    } else if (this.state.isInvestGuardMode) {
      const earnedLabels = (this.state.investGuardParts || INVEST_GUARD_PARTS)
        .slice(0, investGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const investBox = el('div', 'invest-result-summary');
      investBox.appendChild(
        el(
          'p',
          'invest-result-count',
          investGuardCount > 0
            ? `🛡️ 今回集めた資産ガード：${investGuardCount} / ${investGuardGoal} ガード（${earnedLabels}）`
            : `🛡️ 今回集めた資産ガード：0 / ${investGuardGoal} ガード`
        )
      );
      investBox.appendChild(
        el(
          'p',
          'invest-result-hint',
          String(episode.episode_id || '').trim() === '8'
            ? '資産ガード【広告見破り】【特別枠拒否】【個人口座断】【送金中止】【窓口相談】の5つをすべて集めて全問正解すると、『黄金の資産防衛シールド』と『まぼろしグラフ見抜きの黄金そろばん』が贈られます！ぜひもう一度挑戦してみましょう。'
            : '資産ガード【広告見破り】【特別枠拒否】【個人口座断】【送金中止】【窓口相談】の5つをすべて集めて全問正解すると、『黄金の資産防衛シールド』と『うまい話を見抜く・黄金のまねき猫』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(investBox);
    } else if (this.state.isSupportGuardMode) {
      const earnedLabels = (this.state.supportGuardParts || SUPPORT_GUARD_PARTS)
        .slice(0, supportGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const supportBox = el('div', 'support-result-summary');
      supportBox.appendChild(
        el(
          'p',
          'support-result-count',
          supportGuardCount > 0
            ? `🛡️ 今回集めたサポートガード：${supportGuardCount} / ${supportGuardGoal} ガード（${earnedLabels}）`
            : `🛡️ 今回集めたサポートガード：0 / ${supportGuardGoal} ガード`
        )
      );
      supportBox.appendChild(
        el(
          'p',
          'support-result-hint',
          String(episode.episode_id || '').trim() === '9'
            ? 'サポートガード【警告見破り】【遠隔拒否】【電子マネー断】【通話遮断】【窓口相談】の5つをすべて集めて全問正解すると、『黄金のサポートシールド』と『しずかな森の魔法スイッチ』が贈られます！ぜひもう一度挑戦してみましょう。'
            : 'サポートガード【警告見破り】【遠隔拒否】【電子マネー断】【通話遮断】【窓口相談】の5つをすべて集めて全問正解すると、『黄金のサポートシールド』と『遠隔ワナをシャットアウト・黄金のあんしん扉』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(supportBox);
    } else if (this.state.isRomanceGuardMode) {
      const earnedLabels = (this.state.romanceGuardParts || ROMANCE_GUARD_PARTS)
        .slice(0, romanceGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const romanceBox = el('div', 'romance-result-summary');
      romanceBox.appendChild(
        el(
          'p',
          'romance-result-count',
          romanceGuardCount > 0
            ? `💖 今回集めた見守りガード：${romanceGuardCount} / ${romanceGuardGoal} ガード（${earnedLabels}）`
            : `💖 今回集めた見守りガード：0 / ${romanceGuardGoal} ガード`
        )
      );
      romanceBox.appendChild(
        el(
          'p',
          'romance-result-hint',
          String(episode.episode_id || '').trim() === '7'
            ? '見守りガード【面識確認】【税関の罠】【送金拒否】【冷静判断】【窓口相談】の5つをすべて集めて全問正解すると、『黄金のハートガード』と『おしゃべり縁側の茶柱』が贈られます！ぜひもう一度挑戦してみましょう。'
            : '見守りガード【面識確認】【税関の罠】【送金拒否】【冷静判断】【窓口相談】の5つをすべて集めて全問正解すると、『黄金のハートガード』と『海のむこうを見通す・黄金の望遠鏡』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(romanceBox);
    } else if (this.state.isPinGuardMode) {
      const earnedLabels = (this.state.pinGuardParts || PIN_GUARD_PARTS)
        .slice(0, pinGuardCount)
        .map((l) => `【${l}】`)
        .join('');
      const pinBox = el('div', 'pin-result-summary');
      pinBox.appendChild(
        el(
          'p',
          'pin-result-count',
          pinGuardCount > 0
            ? `🔐 今回集めた防犯ガード：${pinGuardCount} / ${pinGuardGoal} ガード（${earnedLabels}）`
            : `🔐 今回集めた防犯ガード：0 / ${pinGuardGoal} ガード`
        )
      );
      pinBox.appendChild(
        el(
          'p',
          'pin-result-hint',
          '防犯ガード【発信元】【カード死守】【暗証厳守】【通話遮断】【110確認】の5つをすべて集めて全問正解すると、『黄金の暗証ガード』と『暗証とカードを守る・黄金のあんしん金庫』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(pinBox);
    } else if (this.state.isAppleMode) {
      const appleBox = el('div', 'apple-result-summary');
      appleBox.appendChild(
        el(
          'p',
          'apple-result-count',
          `🍎 今回集めたリンゴ：${appleCount} / ${this.state.appleGoal} 個`
        )
      );
      appleBox.appendChild(
        el(
          'p',
          'apple-result-hint',
          'リンゴを全部集めて全問正解すると、集めたリンゴがキラキラと『黄金のリンゴ』に変化して『免許皆伝の巻物（称号）』が授与されます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(appleBox);
    } else if (this.state.isDialMode) {
      const assembled = (this.state.dialParts || DIAL_9110_PARTS)
        .slice(0, dialCount)
        .join('');
      const dialBox = el('div', 'dial-result-summary');
      dialBox.appendChild(
        el(
          'p',
          'dial-result-count',
          dialCount > 0
            ? `📞 今回集めた数字パーツ：${dialCount} / ${dialGoal} 個（現在のダイヤル：${assembled}）`
            : `📞 今回集めた数字パーツ：0 / ${dialGoal} 個`
        )
      );
      dialBox.appendChild(
        el(
          'p',
          'dial-result-hint',
          '数字パーツ「#」「9」「1」「1」「0」の5つをすべて集めて全問正解すると、『警察相談専用電話（#9110）』が開通して『#9110つながる・黄金の糸でんわ』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(dialBox);
    } else if (this.state.isShopMode) {
      const earnedLabels = (this.state.shopStamps || SHOP_CHECK_STAMPS)
        .slice(0, shopCount)
        .map((l) => `【${l}】`)
        .join('');
      const shopBox = el('div', 'shop-result-summary');
      shopBox.appendChild(
        el(
          'p',
          'shop-result-count',
          shopCount > 0
            ? `🔍 今回集めたチェック印：${shopCount} / ${shopGoal} 印（${earnedLabels}）`
            : `🔍 今回集めたチェック印：0 / ${shopGoal} 印`
        )
      );
      shopBox.appendChild(
        el(
          'p',
          'shop-result-hint',
          'チェック印【価格】【表記】【支払】【会社】【相談】の5つをすべて集めて全問正解すると、『黄金の目利きルーペ』と『半額ワナ見抜きの黄金てんびん』が贈られます！ぜひもう一度挑戦してみましょう。'
        )
      );
      card.appendChild(shopBox);
    }

    const resultImageUrl = resolveSceneImage(this.state.scenarioDir, scene.image);
    if (resultImageUrl) {
      card.appendChild(
        createSceneImageFigure(
          resultImageUrl,
          `第${episode.episode_id}話「${episode.episode_title}」の結果イラスト`
        )
      );
    }

    if (this.speechPlayer.isSupported()) {
      const controlsRow = el('div', 'novel-speaker-row');
      controlsRow.appendChild(this._createSpeechControls(scene));
      card.appendChild(controlsRow);
    }

    card.appendChild(el('p', 'novel-text', scene.text));

    // Score summary grid
    const scoreGrid = el('div', 'result-score-grid');
    if (totalClues > 0) {
      const clueEval = evaluateClueLevel(discoveredClues.size, totalClues);
      const clueMetric = el('div', `score-metric-box is-${clueEval.level}`);
      clueMetric.appendChild(el('span', 'metric-label', '見つけた怪しいサイン'));
      clueMetric.appendChild(
        el('strong', 'metric-value', `${discoveredClues.size} / ${totalClues} 個`)
      );
      if (clueEval.note) {
        clueMetric.appendChild(el('span', 'metric-note', clueEval.note));
      }
      scoreGrid.appendChild(clueMetric);
    }

    const actionMetric = el('div', `score-metric-box is-${evalResult.level}`);
    actionMetric.appendChild(el('span', 'metric-label', '安全行動スコア'));
    const scoreDisplay = maxActionScore > 0 ? `${actionScore} / ${maxActionScore} 点` : `${actionScore} 点`;
    actionMetric.appendChild(el('strong', 'metric-value', scoreDisplay));
    scoreGrid.appendChild(actionMetric);

    if (this.state.isAppleMode) {
      const appleMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-golden' : 'is-caution'}`
      );
      appleMetric.appendChild(el('span', 'metric-label', '集めたリンゴ'));
      appleMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear ? '✨ 黄金のリンゴ' : `${appleCount} / ${this.state.appleGoal} 個`
        )
      );
      appleMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? `${Math.max(1, appleCount)}個が黄金に昇華・免許皆伝！`
            : '全問正解で黄金のリンゴに変化'
        )
      );
      scoreGrid.appendChild(appleMetric);
    } else if (this.state.isDialMode) {
      const assembled = (this.state.dialParts || DIAL_9110_PARTS)
        .slice(0, dialCount)
        .join('');
      const dialMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-connected' : 'is-caution'}`
      );
      dialMetric.appendChild(el('span', 'metric-label', '相談ダイヤル（#9110）'));
      dialMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '📞 #9110 開通！'
            : dialCount > 0
              ? `${assembled}（${dialCount} / ${dialGoal}）`
              : `0 / ${dialGoal} パーツ`
        )
      );
      dialMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? '#9110つながる・黄金の糸でんわを贈呈！'
            : '全問正解で #9110 開通＆黄金の糸でんわ'
        )
      );
      scoreGrid.appendChild(dialMetric);
    } else if (this.state.isShopMode) {
      const earnedLabels = (this.state.shopStamps || SHOP_CHECK_STAMPS)
        .slice(0, shopCount)
        .join('・');
      const shopMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-shop-master' : 'is-caution'}`
      );
      shopMetric.appendChild(el('span', 'metric-label', 'お買い物チェック印'));
      shopMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '✨ 黄金の目利きルーペ'
            : shopCount > 0
              ? `${earnedLabels}（${shopCount} / ${shopGoal}）`
              : `0 / ${shopGoal} 印`
        )
      );
      shopMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? '半額ワナ見抜きの黄金てんびんを贈呈！'
            : '全問正解で黄金のルーペ＆黄金てんびん'
        )
      );
      scoreGrid.appendChild(shopMetric);
    } else if (this.state.isCardMode) {
      const earnedLabels = (this.state.cardParts || CARD_SHIELD_PARTS)
        .slice(0, cardCount)
        .join('・');
      const cardMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-card-master' : 'is-caution'}`
      );
      cardMetric.appendChild(el('span', 'metric-label', 'カード防衛シールド'));
      cardMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🛡️ 黄金の防衛シールド'
            : cardCount > 0
              ? `${earnedLabels}（${cardCount} / ${cardGoal}）`
              : `0 / ${cardGoal} パーツ`
        )
      );
      cardMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? 'カードうらめんのまほう鏡を贈呈！'
            : '全問正解で黄金のシールド＆まほう鏡'
        )
      );
      scoreGrid.appendChild(cardMetric);
    } else if (this.state.isGovGuardMode) {
      const earnedLabels = (this.state.govGuardParts || GOV_GUARD_PARTS)
        .slice(0, govGuardCount)
        .join('・');
      const govMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-gov-master' : 'is-caution'}`
      );
      govMetric.appendChild(el('span', 'metric-label', '公式確認スタンプ'));
      govMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🏛️ 黄金の公式確認印'
            : govGuardCount > 0
              ? `${earnedLabels}（${govGuardCount} / ${govGuardGoal}）`
              : `0 / ${govGuardGoal} 印`
        )
      );
      govMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? 'ほんもの市役所のまほう伝書バトを贈呈！'
            : '全問正解で黄金の確認印＆まほう伝書バト'
        )
      );
      scoreGrid.appendChild(govMetric);
    } else if (this.state.isCarrierGuardMode) {
      const earnedLabels = (this.state.carrierGuardParts || CARRIER_GUARD_PARTS)
        .slice(0, carrierGuardCount)
        .join('・');
      const carrierMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-carrier-master' : 'is-caution'}`
      );
      carrierMetric.appendChild(el('span', 'metric-label', '安心回線パーツ'));
      carrierMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '📶 黄金の安心回線シールド'
            : carrierGuardCount > 0
              ? `${earnedLabels}（${carrierGuardCount} / ${carrierGuardGoal}）`
              : `0 / ${carrierGuardGoal} パーツ`
        )
      );
      carrierMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? 'とまらないスマホの虹色アンテナを贈呈！'
            : '全問正解で黄金のシールド＆虹色アンテナ'
        )
      );
      scoreGrid.appendChild(carrierMetric);
    } else if (this.state.isFamilyGuardMode) {
      const earnedLabels = (this.state.familyGuardParts || FAMILY_GUARD_PARTS)
        .slice(0, familyGuardCount)
        .join('・');
      const familyMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-family-master' : 'is-caution'}`
      );
      familyMetric.appendChild(el('span', 'metric-label', '合言葉パーツ'));
      familyMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🔑 黄金の合言葉キー'
            : familyGuardCount > 0
              ? `${earnedLabels}（${familyGuardCount} / ${familyGuardGoal}）`
              : `0 / ${familyGuardGoal} パーツ`
        )
      );
      familyMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? '家族の合言葉・ほっこり宝箱を贈呈！'
            : '全問正解で黄金のキー＆ほっこり宝箱'
        )
      );
      scoreGrid.appendChild(familyMetric);
    } else if (this.state.isVoiceGuardMode) {
      const earnedLabels = (this.state.voiceGuardParts || VOICE_GUARD_PARTS)
        .slice(0, voiceGuardCount)
        .join('・');
      const voiceMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-voice-master' : 'is-caution'}`
      );
      voiceMetric.appendChild(el('span', 'metric-label', '声確認ガード'));
      voiceMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🎙️ 黄金のボイスガード'
            : voiceGuardCount > 0
              ? `${earnedLabels}（${voiceGuardCount} / ${voiceGuardGoal}）`
              : `0 / ${voiceGuardGoal} ガード`
        )
      );
      voiceMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? 'ほんものの声ききわけ・黄金の貝がらを贈呈！'
            : '全問正解で黄金のボイスガード＆黄金の貝がら'
        )
      );
      scoreGrid.appendChild(voiceMetric);
    } else if (this.state.isInvestGuardMode) {
      const earnedLabels = (this.state.investGuardParts || INVEST_GUARD_PARTS)
        .slice(0, investGuardCount)
        .join('・');
      const investMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-invest-master' : 'is-caution'}`
      );
      investMetric.appendChild(el('span', 'metric-label', '資産防衛ガード'));
      investMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🛡️ 黄金の資産防衛シールド'
            : investGuardCount > 0
              ? `${earnedLabels}（${investGuardCount} / ${investGuardGoal}）`
              : `0 / ${investGuardGoal} ガード`
        )
      );
      const isEp8 = String(episode.episode_id || '').trim() === '8';
      investMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? isEp8
              ? 'まぼろしグラフ見抜きの黄金そろばんを贈呈！'
              : 'うまい話を見抜く・黄金のまねき猫を贈呈！'
            : isEp8
              ? '全問正解で黄金のシールド＆黄金そろばん'
              : '全問正解で黄金のシールド＆黄金のまねき猫'
        )
      );
      scoreGrid.appendChild(investMetric);
    } else if (this.state.isSupportGuardMode) {
      const earnedLabels = (this.state.supportGuardParts || SUPPORT_GUARD_PARTS)
        .slice(0, supportGuardCount)
        .join('・');
      const supportMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-support-master' : 'is-caution'}`
      );
      supportMetric.appendChild(el('span', 'metric-label', 'サポート詐欺防衛ガード'));
      supportMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🛡️ 黄金のサポートシールド'
            : supportGuardCount > 0
              ? `${earnedLabels}（${supportGuardCount} / ${supportGuardGoal}）`
              : `0 / ${supportGuardGoal} ガード`
        )
      );
      const isEp9 = String(episode.episode_id || '').trim() === '9';
      supportMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? isEp9
              ? 'しずかな森の魔法スイッチを贈呈！'
              : '遠隔ワナをシャットアウト・黄金のあんしん扉を贈呈！'
            : isEp9
              ? '全問正解で黄金のシールド＆魔法スイッチ'
              : '全問正解で黄金のシールド＆黄金のあんしん扉'
        )
      );
      scoreGrid.appendChild(supportMetric);
    } else if (this.state.isRomanceGuardMode) {
      const earnedLabels = (this.state.romanceGuardParts || ROMANCE_GUARD_PARTS)
        .slice(0, romanceGuardCount)
        .join('・');
      const romanceMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-romance-master' : 'is-caution'}`
      );
      romanceMetric.appendChild(el('span', 'metric-label', 'ロマンス詐欺見守りガード'));
      romanceMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '💖 黄金のハートガード'
            : romanceGuardCount > 0
              ? `${earnedLabels}（${romanceGuardCount} / ${romanceGuardGoal}）`
              : `0 / ${romanceGuardGoal} ガード`
        )
      );
      const isEp7 = String(episode.episode_id || '').trim() === '7';
      romanceMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? isEp7
              ? 'おしゃべり縁側の茶柱を贈呈！'
              : '海のむこうを見通す・黄金の望遠鏡を贈呈！'
            : isEp7
              ? '全問正解で黄金のハートガード＆縁側の茶柱'
              : '全問正解で黄金のハートガード＆黄金の望遠鏡'
        )
      );
      scoreGrid.appendChild(romanceMetric);
    } else if (this.state.isPinGuardMode) {
      const earnedLabels = (this.state.pinGuardParts || PIN_GUARD_PARTS)
        .slice(0, pinGuardCount)
        .join('・');
      const pinMetric = el(
        'div',
        `score-metric-box ${isPerfectClear ? 'is-pin-master' : 'is-caution'}`
      );
      pinMetric.appendChild(el('span', 'metric-label', '暗証・カード防犯ガード'));
      pinMetric.appendChild(
        el(
          'strong',
          'metric-value',
          isPerfectClear
            ? '🔐 黄金の暗証ガード'
            : pinGuardCount > 0
              ? `${earnedLabels}（${pinGuardCount} / ${pinGuardGoal}）`
              : `0 / ${pinGuardGoal} ガード`
        )
      );
      pinMetric.appendChild(
        el(
          'span',
          'metric-note',
          isPerfectClear
            ? '暗証とカードを守る・黄金のあんしん金庫を贈呈！'
            : '全問正解で黄金の暗証ガード＆黄金のあんしん金庫'
        )
      );
      scoreGrid.appendChild(pinMetric);
    }

    card.appendChild(scoreGrid);

    // Key takeaway tip
    if (scene.tip_title || scene.tip_body) {
      const tipBox = el('div', 'info-panel info-panel-teal');
      tipBox.appendChild(el('h3', 'panel-heading', `📌 ${scene.tip_title || '覚えておきたい行動ルール'}`));
      tipBox.appendChild(el('p', 'panel-body', scene.tip_body));
      card.appendChild(tipBox);
    }

    // Official consultation contacts
    const helpBox = el('div', 'info-panel info-panel-amber');
    helpBox.appendChild(el('h3', 'panel-heading', '📞 困ったとき・迷ったときの公的相談窓口'));
    const list = el('ul', 'helpline-list');
    const li1 = el('li');
    li1.appendChild(el('strong', 'helpline-num', '#9110'));
    li1.appendChild(
      document.createTextNode('（警察相談専用電話：詐欺かな？と迷ったときの相談窓口）')
    );
    const li2 = el('li');
    li2.appendChild(el('strong', 'helpline-num', '188'));
    li2.appendChild(
      document.createTextNode('（消費者ホットライン「いやや！」：お近くの消費生活センターにつながります）')
    );
    list.appendChild(li1);
    list.appendChild(li2);
    helpBox.appendChild(list);
    card.appendChild(helpBox);

    // Result action buttons
    const isClearedThisRun =
      evalResult.level === 'good' ||
      evalResult.level === 'caution' ||
      isPerfectClear;
    const nextEpisode =
      typeof this.callbacks.getNextEpisode === 'function'
        ? this.callbacks.getNextEpisode(episode)
        : null;
    const isFinalEpisode = Number.parseInt(episode.episode_id, 10) >= 15;

    if (isClearedThisRun && !nextEpisode && isFinalEpisode) {
      const allClearBanner = el('div', 'result-all-clear-banner');
      allClearBanner.textContent =
        '🎉 最終ストーリー（第15話）までクリアしました！おめでとうございます！';
      card.appendChild(allClearBanner);
    } else if (!isClearedThisRun) {
      card.appendChild(
        el(
          'p',
          'result-next-hint',
          'もう一度挑戦して安全な行動を選ぶと、次のストーリーに進めます！'
        )
      );
    }

    const actions = el('div', 'action-stack');

    if (isClearedThisRun && nextEpisode) {
      const nextBtn = el(
        'button',
        'btn btn-primary btn-large',
        `▶ 次のストーリーへ進む（第${nextEpisode.episode_id}話：${nextEpisode.episode_title}）`
      );
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', () =>
        this.callbacks.onStartNextEpisode?.(nextEpisode)
      );
      actions.appendChild(nextBtn);
    }

    const retryBtn = el(
      'button',
      `btn ${isClearedThisRun && nextEpisode ? 'btn-secondary' : 'btn-primary'} btn-large`,
      '🔄 もう一度このお話を試す'
    );
    retryBtn.type = 'button';
    retryBtn.addEventListener('click', () =>
      this.startEpisode(episode, episode.status === 'dummy')
    );

    const listBtn = el('button', 'btn btn-outline btn-large', '📚 ストーリー画面へもどる');
    listBtn.type = 'button';
    listBtn.addEventListener('click', () =>
      this.callbacks.onNavigateToc
        ? this.callbacks.onNavigateToc()
        : this.callbacks.onNavigateEpisodes()
    );

    const dbBtn = el('button', 'btn btn-outline btn-large', '📚 知恵袋');
    dbBtn.type = 'button';
    dbBtn.addEventListener('click', () =>
      this.callbacks.onNavigateDb(String(episode.episode_id || '').trim())
    );

    actions.appendChild(retryBtn);
    actions.appendChild(listBtn);
    actions.appendChild(dbBtn);
    card.appendChild(actions);

    this.container.appendChild(card);
    this._mountStoryTilesBelow(episode);
  }
}
