import { loadCSV } from './csvParser.js';
import { NovelEngine } from './novelEngine.js?v=20261215-10';
import { KnowledgeDbView } from './knowledgeDb.js';
import { ContactsView } from './contactsView.js';
import { HiyariView } from './hiyariView.js?v=20261209-3';

const PROGRESS_STORAGE_KEY = 'moshimo_episode_achievements_v1';

const ACHIEVEMENT_BADGE_BY_LEVEL = {
  good: {
    barClass: 'is-good',
    pillClass: 'achievement-pill-good',
    label: '✅ 安全クリア',
  },
  caution: {
    barClass: 'is-caution',
    pillClass: 'achievement-pill-caution',
    label: '⚠️ もう一歩（途中回避）',
  },
  bad: {
    barClass: 'is-bad',
    pillClass: 'achievement-pill-bad',
    label: '🚨 危険ルート（もう一度挑戦）',
  },
  neutral: {
    barClass: 'is-neutral',
    pillClass: 'achievement-pill-neutral',
    label: '📖 体験済み',
  },
};

const SERIES_GROUPS = [
  {
    prefix: 'A',
    heading: 'シリーズA：日常防御・スマホ謎解きシナリオ（第1〜10話）',
    desc: 'SMSや通知画面から違和感を見抜く日常の練習です。',
  },
  {
    prefix: 'B',
    heading: 'シリーズB：心理的盲点・通話介入シナリオ（第11〜15話）',
    desc: '家族への思いやりや不安につけ込む手口に備えます。',
  },
];

const TILE_MEDIA_BY_EPISODE = {
  1: {
    src: './data/scenarios/01/tile_summary.jpg',
    alt: '第1話：不在通知SMSと宅配荷物・リンゴについて考える女性主人公のイラスト',
  },
  2: {
    src: './data/scenarios/02/tile_summary.jpg',
    alt: '第2話：カード会社を装う通知を見て立ち止まって考える男性主人公のイラスト',
  },
  3: {
    src: './data/scenarios/03/tile_summary.jpg',
    alt: '第3話：市役所を装う給付金案内の通知を見て立ち止まって考える男性主人公のイラスト',
  },
  4: {
    src: './data/scenarios/04/tile_summary.jpg',
    alt: '第4話：通信会社を装う未納・回線停止通知を見て立ち止まって考える青いワンピースの若い女性主人公のイラスト',
  },
  5: {
    src: './data/scenarios/05/tile_summary.jpg',
    alt: '第5話：偽警察官のビデオ通話を見て驚く女性主人公のイラスト',
  },
  6: {
    src: './data/scenarios/06/tile_summary.jpg',
    alt: '第6話：孫を名乗る緊急メッセージに気づき、落ち着いて立ち止まる上質な背広の男性会社役員のイラスト',
  },
  7: {
    src: './data/scenarios/07/tile_summary.jpg',
    alt: '第7話：SNSで親しくなった相手からの金銭支援の相談に立ち止まって考える眼鏡とグレーのワンピースの女性主人公のイラスト',
  },
  8: {
    src: './data/scenarios/08/tile_summary.jpg',
    alt: '第8話：増え続ける資産画面と出金手数料の要求に立ち止まって考える男性主人公のイラスト',
  },
  9: {
    src: './data/scenarios/09/tile_summary.jpg',
    alt: '第9話：突然表示されたウイルス警告に驚き、画面に触れず立ち止まる女性主人公のイラスト',
  },
  10: {
    src: './data/scenarios/10/tile_summary.jpg',
    alt: '第10話：半額セールの偽通販サイトに気づいて立ち止まる若い男性主人公のイラスト',
  },
  11: {
    src: './data/scenarios/11/tile_summary.jpg',
    alt: '第11話：娘そっくりのAI音声による緊急電話に気づき、別経路で確認する男性主人公のイラスト',
  },
  12: {
    src: './data/scenarios/12/tile_summary.jpg',
    alt: '第12話：SNSの特別投資話と個人口座への送金要求に気づき、立ち止まる女性主人公のイラスト',
  },
  13: {
    src: './data/scenarios/13/tile_summary.jpg',
    alt: '第13話：パソコンの偽ウイルス警告と電子マネー購入の指示に気づき、立ち止まる女性主人公のイラスト',
  },
  14: {
    src: './data/scenarios/14/tile_summary.jpg',
    alt: '第14話：海外駐在員を名乗る相手からの送金要求に気づき、立ち止まって考える女性主人公のイラスト',
  },
  15: {
    src: './data/scenarios/15/tile_summary.jpg',
    alt: '第15話：警察官を名乗る不審な電話に気づき、キャッシュカードを守って立ち止まる女性主人公のイラスト',
  },
};

const appState = {
  episodes: [],
  knowledgeRecords: [],
  achievements: {},
  currentView: 'title',
  viewHistory: [],
  lastEpisodeId: null,
};

function loadAchievements() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

const LEVEL_RANK = {
  bad: 0,
  neutral: 1,
  caution: 2,
  good: 3,
};

function isEpisodeCleared(ach) {
  if (!ach || typeof ach !== 'object') return false;
  if (ach.storyCleared === true || ach.perfect === true) return true;
  if (ach.cleared === true && (ach.bestLevel === 'good' || ach.bestLevel === 'caution')) {
    return true;
  }
  return false;
}

function getSortedEpisodes() {
  return [...appState.episodes].sort(
    (a, b) => Number.parseInt(a.episode_id, 10) - Number.parseInt(b.episode_id, 10)
  );
}

function getProgressionState() {
  const sorted = getSortedEpisodes();
  const clearedEpisodes = [];
  let nextEpisode = null;

  sorted.forEach((ep) => {
    const id = String(ep.episode_id || '').trim();
    const ach = appState.achievements[id];
    if (isEpisodeCleared(ach)) {
      clearedEpisodes.push(ep);
    } else if (!nextEpisode) {
      nextEpisode = ep;
    }
  });

  return {
    nextEpisode,
    clearedEpisodes,
    clearedCount: clearedEpisodes.length,
    totalCount: sorted.length,
    allCleared: sorted.length > 0 && clearedEpisodes.length === sorted.length,
  };
}

function getNextEpisodeAfter(episode) {
  const currentNum = Number.parseInt(episode?.episode_id, 10);
  if (!Number.isFinite(currentNum)) return null;
  const targetNum = currentNum + 1;
  return (
    getSortedEpisodes().find(
      (ep) => Number.parseInt(ep.episode_id, 10) === targetNum
    ) || null
  );
}

function saveEpisodeAchievement(summary) {
  const episodeId = String(summary?.episodeId || '').trim();
  if (!episodeId) return;

  const prev = appState.achievements[episodeId] || {};
  const currentLevel = summary.resultLevel || 'neutral';
  const prevLevel = prev.bestLevel || 'bad';
  const bestLevel =
    (LEVEL_RANK[currentLevel] ?? 0) >= (LEVEL_RANK[prevLevel] ?? 0)
      ? currentLevel
      : prevLevel;
  const thisRunCleared =
    Boolean(summary.perfect) ||
    currentLevel === 'good' ||
    currentLevel === 'caution';
  const storyCleared = Boolean(
    prev.storyCleared || isEpisodeCleared(prev) || thisRunCleared
  );

  const next = {
    cleared: Boolean(prev.cleared || summary.cleared),
    storyCleared,
    rewardMode: summary.rewardMode || prev.rewardMode || (summary.isAppleMode ? 'apple' : 'none'),
    bestApples: Math.max(prev.bestApples || 0, summary.apples || 0),
    appleGoal: summary.appleGoal || prev.appleGoal || 0,
    bestDialCount: Math.max(prev.bestDialCount || 0, summary.dialCount || 0),
    dialGoal: summary.dialGoal || prev.dialGoal || 0,
    bestFamilyGuardCount: Math.max(prev.bestFamilyGuardCount || 0, summary.familyGuardCount || 0),
    familyGuardGoal: summary.familyGuardGoal || prev.familyGuardGoal || 0,
    bestShopCount: Math.max(prev.bestShopCount || 0, summary.shopCount || 0),
    shopGoal: summary.shopGoal || prev.shopGoal || 0,
    bestCardCount: Math.max(prev.bestCardCount || 0, summary.cardCount || 0),
    cardGoal: summary.cardGoal || prev.cardGoal || 0,
    bestGovGuardCount: Math.max(prev.bestGovGuardCount || 0, summary.govGuardCount || 0),
    govGuardGoal: summary.govGuardGoal || prev.govGuardGoal || 0,
    bestCarrierGuardCount: Math.max(prev.bestCarrierGuardCount || 0, summary.carrierGuardCount || 0),
    carrierGuardGoal: summary.carrierGuardGoal || prev.carrierGuardGoal || 0,
    bestVoiceGuardCount: Math.max(prev.bestVoiceGuardCount || 0, summary.voiceGuardCount || 0),
    voiceGuardGoal: summary.voiceGuardGoal || prev.voiceGuardGoal || 0,
    bestInvestGuardCount: Math.max(prev.bestInvestGuardCount || 0, summary.investGuardCount || 0),
    investGuardGoal: summary.investGuardGoal || prev.investGuardGoal || 0,
    bestSupportGuardCount: Math.max(prev.bestSupportGuardCount || 0, summary.supportGuardCount || 0),
    supportGuardGoal: summary.supportGuardGoal || prev.supportGuardGoal || 0,
    bestPinGuardCount: Math.max(prev.bestPinGuardCount || 0, summary.pinGuardCount || 0),
    pinGuardGoal: summary.pinGuardGoal || prev.pinGuardGoal || 0,
    bestRomanceGuardCount: Math.max(prev.bestRomanceGuardCount || 0, summary.romanceGuardCount || 0),
    romanceGuardGoal: summary.romanceGuardGoal || prev.romanceGuardGoal || 0,
    perfect: Boolean(prev.perfect || summary.perfect),
    bestLevel,
  };

  appState.achievements[episodeId] = next;
  try {
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify(appState.achievements)
    );
  } catch {
    // Ignore storage quota or private browsing errors
  }
  renderTocView();
  renderEpisodesList();
  hiyariView?.refresh();
}

const elements = {};
let novelEngine = null;
let knowledgeDbView = null;
let contactsView = null;
let hiyariView = null;

function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== '') node.textContent = text;
  return node;
}

function startEpisodeByRecord(ep) {
  if (!ep) return;
  const episodeIdStr = String(ep.episode_id || '').trim();
  appState.lastEpisodeId = episodeIdStr;
  navigateTo('novel', appState.currentView !== 'novel');
  novelEngine.startEpisode(ep);
}

/**
 * Switch active view and record navigation history.
 * @param {'title'|'toc'|'episodes'|'novel'|'db'|'contacts'|'hiyari'} nextView
 * @param {boolean} pushHistory
 */
function navigateTo(nextView, pushHistory = true) {
  if (nextView !== 'novel') {
    novelEngine?.stopSpeech();
  }

  const prevView = appState.currentView;

  if (nextView === 'title') {
    appState.viewHistory = [];
    appState.lastEpisodeId = null;
  } else if (pushHistory && prevView && prevView !== nextView) {
    appState.viewHistory.push(prevView);
  }
  appState.currentView = nextView;

  document.querySelectorAll('.app-view').forEach((section) => {
    section.hidden = section.id !== `view-${nextView}`;
  });

  document.body.classList.toggle('is-title-view', nextView === 'title');

  // Update persistent back button availability
  if (elements.globalBackBtn) {
    const canGoBack = appState.viewHistory.length > 0 || nextView !== 'title';
    elements.globalBackBtn.disabled = !canGoBack;
    elements.globalBackBtn.setAttribute('aria-disabled', String(!canGoBack));
  }

  if (prevView === 'novel' && nextView === 'toc' && appState.lastEpisodeId) {
    const scopeContainer = elements.tocContainer;
    const targetCard = scopeContainer?.querySelector(
      `[data-episode-id="${appState.lastEpisodeId}"]`
    );
    if (targetCard) {
      requestAnimationFrame(() => {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      return;
    }
  }

  window.scrollTo({ top: 0, behavior: nextView === 'title' ? 'auto' : 'smooth' });
}

/**
 * Persistent "ひとつ戻る" handler.
 */
function handleGlobalBack() {
  if (appState.currentView === 'hiyari' && hiyariView?.handleBack()) {
    return;
  }
  if (appState.viewHistory.length > 0) {
    const prev = appState.viewHistory.pop();
    navigateTo(prev, false);
  } else if (appState.currentView !== 'title') {
    navigateTo('title', false);
  }
}

/**
 * Render Table of Contents (15 one-line episode buttons).
 */
function renderTocView() {
  const container = elements.tocContainer;
  if (!container) return;
  container.innerHTML = '';

  const intro = el('section', 'card toc-intro');
  const title = el('h2', 'toc-intro-title');
  title.appendChild(el('span', 'toc-intro-heading', 'ストーリー目次'));
  title.appendChild(el('span', 'toc-intro-count', '全15話'));
  intro.appendChild(title);
  intro.appendChild(
    el(
      'p',
      'toc-lead-text',
      '気になるお話を1つ選んで体験してみましょう。'
    )
  );
  container.appendChild(intro);

  SERIES_GROUPS.forEach((group) => {
    const groupEpisodes = appState.episodes.filter((ep) =>
      (ep.series || '').startsWith(group.prefix)
    );
    if (!groupEpisodes.length) return;

    const section = el('section', 'series-section toc-series-section');
    const headingBox = el('div', 'series-heading-box');
    headingBox.appendChild(el('h3', 'series-heading', group.heading));
    headingBox.appendChild(el('p', 'series-desc', group.desc));
    section.appendChild(headingBox);

    const list = el('div', 'toc-list');
    groupEpisodes.forEach((ep) => {
      const isPlayable = ep.status === 'playable';
      const episodeIdStr = String(ep.episode_id || '').trim();
      const rowBtn = el(
        'button',
        `btn toc-row-btn ${isPlayable ? 'is-playable' : 'is-dummy'}`
      );
      rowBtn.type = 'button';
      rowBtn.dataset.episodeId = episodeIdStr;

      const tileMedia = TILE_MEDIA_BY_EPISODE[episodeIdStr];
      if (tileMedia) {
        const thumb = document.createElement('img');
        thumb.className = 'toc-row-thumb';
        thumb.src = tileMedia.src;
        thumb.alt = '';
        thumb.loading = 'lazy';
        thumb.addEventListener('error', () => {
          thumb.hidden = true;
        });
        rowBtn.appendChild(thumb);
      }

      rowBtn.appendChild(el('span', 'toc-row-num', `第${episodeIdStr}話`));
      rowBtn.appendChild(el('span', 'toc-row-title', ep.episode_title || ''));

      const meta = el('span', 'toc-row-meta');
      const ach = appState.achievements[episodeIdStr];
      if (ach && ach.cleared) {
        let statusIcon = '📖';
        let statusLabel = '体験済み';
        if (ach.perfect) {
          statusIcon = '👑';
          statusLabel = 'パーフェクト達成';
        } else if (ach.bestLevel === 'good') {
          statusIcon = '✅';
          statusLabel = '安全クリア';
        }
        const statusBadge = el('span', 'toc-row-status', statusIcon);
        statusBadge.title = statusLabel;
        statusBadge.setAttribute('aria-label', statusLabel);
        meta.appendChild(statusBadge);
      }
      meta.appendChild(el('span', 'toc-row-arrow', '▶'));
      rowBtn.appendChild(meta);

      rowBtn.addEventListener('click', () => startEpisodeByRecord(ep));
      list.appendChild(rowBtn);
    });

    section.appendChild(list);
    container.appendChild(section);
  });
}

/**
 * Create an illustrated episode tile card.
 * @param {Record<string, string>} ep
 * @param {{ mode?: 'next'|'cleared', currentEpisodeId?: string | null }} options
 * @returns {HTMLElement}
 */
function createEpisodeTileCard(ep, { mode = 'next', currentEpisodeId = null } = {}) {
  const isPlayable = ep.status === 'playable';
  const episodeIdStr = String(ep.episode_id || '').trim();
  const isFinalEpisode = Number.parseInt(episodeIdStr, 10) >= 15;
  const isCurrent = Boolean(
    currentEpisodeId && String(currentEpisodeId).trim() === episodeIdStr
  );
  const ach = appState.achievements[episodeIdStr];
  const isCleared = mode === 'cleared' || isEpisodeCleared(ach);

  const card = el(
    'article',
    `card episode-card ${isPlayable ? 'is-playable' : 'is-dummy'}${
      isCleared ? ' is-cleared-card' : ''
    }${isCurrent ? ' is-current-episode' : ''}`
  );
  card.dataset.episodeId = episodeIdStr;

  const topRow = el('div', 'episode-card-top');
  topRow.appendChild(el('span', 'episode-num', `第${ep.episode_id}話`));
  topRow.appendChild(el('span', 'badge badge-category', ep.category));
  if (isCurrent && mode === 'cleared') {
    topRow.appendChild(el('span', 'badge badge-cleared', '✅ クリア済み'));
    topRow.appendChild(el('span', 'badge badge-current', '📖 いま開いています'));
  } else if (isCurrent) {
    topRow.appendChild(el('span', 'badge badge-current', '📖 いま開いています'));
  } else if (mode === 'cleared') {
    topRow.appendChild(el('span', 'badge badge-cleared', '✅ クリア済み'));
  } else if (isFinalEpisode) {
    topRow.appendChild(el('span', 'badge badge-final', '最終話'));
  } else {
    topRow.appendChild(el('span', 'badge badge-playable', '挑戦中'));
  }
  card.appendChild(topRow);

  card.appendChild(el('h4', 'episode-card-title', ep.episode_title));
  const tileMedia = TILE_MEDIA_BY_EPISODE[episodeIdStr];
  if (tileMedia) {
    const fig = el('figure', 'episode-card-summary-figure');
    const img = document.createElement('img');
    img.className = 'episode-card-summary-img';
    img.src = tileMedia.src;
    img.alt = tileMedia.alt;
    img.loading = 'lazy';
    const fallbackSummary = el('p', 'episode-card-summary', ep.summary);
    fallbackSummary.hidden = true;
    img.addEventListener('error', () => {
      fig.hidden = true;
      fallbackSummary.hidden = false;
    });
    fig.appendChild(img);
    card.appendChild(fig);
    card.appendChild(fallbackSummary);
  } else {
    card.appendChild(el('p', 'episode-card-summary', ep.summary));
  }

  let btnLabel = `▶ 第${ep.episode_id}話を体験する`;
  let btnClass = 'btn btn-large btn-primary';
  if (isCurrent) {
    btnLabel = '🔄 このお話を最初からやり直す';
    btnClass = 'btn btn-large btn-secondary';
  } else if (mode === 'cleared') {
    btnLabel = '🔄 もう一度試す';
    btnClass = 'btn btn-large btn-secondary';
  } else if (isFinalEpisode) {
    btnLabel = '▶ 最終話（第15話）を体験する';
  }
  const btn = el('button', btnClass, btnLabel);
  btn.type = 'button';
  btn.addEventListener('click', () => startEpisodeByRecord(ep));
  card.appendChild(btn);
  if (ach && ach.cleared) {
    const epIdStr = episodeIdStr;
    const isCardEp = ach.rewardMode === 'cardShield' || epIdStr === '2';
    const isGovGuardEp = ach.rewardMode === 'govGuard' || epIdStr === '3';
    const isCarrierGuardEp = ach.rewardMode === 'carrierGuard' || epIdStr === '4';
    const isDialEp = ach.rewardMode === 'dial9110' || epIdStr === '5';
    const isFamilyGuardEp = ach.rewardMode === 'familyGuard' || epIdStr === '6';
    const isShopEp = ach.rewardMode === 'shop188' || epIdStr === '10';
    const isVoiceGuardEp = ach.rewardMode === 'voiceGuard' || epIdStr === '11';
    const isInvestGuardEp = ach.rewardMode === 'investGuard' || epIdStr === '8' || epIdStr === '12';
    const isSupportGuardEp = ach.rewardMode === 'supportGuard' || epIdStr === '9' || epIdStr === '13';
    const isRomanceGuardEp = ach.rewardMode === 'romanceGuard' || epIdStr === '7' || epIdStr === '14';
    const isPinGuardEp = ach.rewardMode === 'pinGuard' || epIdStr === '15';
    if (ach.perfect) {
      const achBar = el('div', 'episode-achievement-bar is-perfect');
      if (isCardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-card', '🛡️ 黄金の防衛シールド')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-card-cert', '🔎 カード裏面のまほう鏡')
        );
      } else if (isGovGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-gov', '🏛️ 黄金の公式確認印')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-gov-cert', '🕊️ まほうの伝書バト')
        );
      } else if (isCarrierGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-carrier', '📶 黄金の安心回線シールド')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-carrier-cert', '📡 虹色あんしんアンテナ')
        );
      } else if (isFamilyGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-family', '🔑 黄金の合言葉キー')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-family-cert', '🎁 合言葉の宝箱')
        );
      } else if (isVoiceGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-voice', '🎙️ 黄金のボイスガード')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-voice-cert', '🐚 黄金のききわけ貝がら')
        );
      } else if (isInvestGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-invest', '🛡️ 黄金の資産防衛シールド')
        );
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-invest-cert',
            epIdStr === '8' ? '🧮 黄金のそろばん' : '🐱 黄金のまねき猫'
          )
        );
      } else if (isSupportGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-support', '🛡️ 黄金のサポートシールド')
        );
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-support-cert',
            epIdStr === '9' ? '🔘 魔法のしずかスイッチ' : '🚪 黄金のあんしん扉'
          )
        );
      } else if (isRomanceGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-romance', '💖 黄金のハートガード')
        );
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-romance-cert',
            epIdStr === '7' ? '🍵 おしゃべり縁側の茶柱' : '🔭 黄金の望遠鏡'
          )
        );
      } else if (isPinGuardEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-pin', '🔐 黄金の暗証ガード')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-pin-cert', '👑 黄金のあんしん金庫')
        );
      } else if (isShopEp) {
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-shop', '🔍 目利き達人')
        );
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-shop-cert', '⚖️ 黄金のお買い物てんびん')
        );
      } else {
        achBar.appendChild(
          el(
            'span',
            `achievement-pill ${isDialEp ? 'achievement-pill-dial' : 'achievement-pill-gold'}`,
            isDialEp ? '📞 #9110 開通！' : '✨🍎 黄金のリンゴ'
          )
        );
        achBar.appendChild(
          el(
            'span',
            `achievement-pill ${isDialEp ? 'achievement-pill-certificate' : 'achievement-pill-scroll'}`,
            isDialEp ? '☎️ 黄金の糸でんわ' : '📜 免許皆伝'
          )
        );
      }
      card.appendChild(achBar);
    } else {
      const levelMeta =
        ACHIEVEMENT_BADGE_BY_LEVEL[ach.bestLevel] ||
        ACHIEVEMENT_BADGE_BY_LEVEL.neutral;
      const achBar = el('div', `episode-achievement-bar ${levelMeta.barClass}`);
      achBar.appendChild(
        el('span', `achievement-pill ${levelMeta.pillClass}`, levelMeta.label)
      );
      if (isCardEp && ach.bestCardCount > 0) {
        const cardGoal = ach.cardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-card-partial',
            `🛡️ 防衛パーツ（${ach.bestCardCount}/${cardGoal}）`
          )
        );
      } else if (isGovGuardEp && ach.bestGovGuardCount > 0) {
        const govGuardGoal = ach.govGuardGoal || 4;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-gov-partial',
            `🏛️ 公式確認スタンプ（${ach.bestGovGuardCount}/${govGuardGoal}）`
          )
        );
      } else if (isCarrierGuardEp && ach.bestCarrierGuardCount > 0) {
        const carrierGuardGoal = ach.carrierGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-carrier-partial',
            `📶 安心回線パーツ（${ach.bestCarrierGuardCount}/${carrierGuardGoal}）`
          )
        );
      } else if (isFamilyGuardEp && ach.bestFamilyGuardCount > 0) {
        const familyGuardGoal = ach.familyGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-family-partial',
            `🔑 合言葉パーツ（${ach.bestFamilyGuardCount}/${familyGuardGoal}）`
          )
        );
      } else if (isVoiceGuardEp && ach.bestVoiceGuardCount > 0) {
        const voiceGuardGoal = ach.voiceGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-voice-partial',
            `🎙️ 声確認ガード（${ach.bestVoiceGuardCount}/${voiceGuardGoal}）`
          )
        );
      } else if (isInvestGuardEp && ach.bestInvestGuardCount > 0) {
        const investGuardGoal = ach.investGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-invest-partial',
            `🛡️ 資産ガード（${ach.bestInvestGuardCount}/${investGuardGoal}）`
          )
        );
      } else if (isSupportGuardEp && ach.bestSupportGuardCount > 0) {
        const supportGuardGoal = ach.supportGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-support-partial',
            `🛡️ サポートガード（${ach.bestSupportGuardCount}/${supportGuardGoal}）`
          )
        );
      } else if (isRomanceGuardEp && ach.bestRomanceGuardCount > 0) {
        const romanceGuardGoal = ach.romanceGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-romance-partial',
            `💖 見守りガード（${ach.bestRomanceGuardCount}/${romanceGuardGoal}）`
          )
        );
      } else if (isPinGuardEp && ach.bestPinGuardCount > 0) {
        const pinGuardGoal = ach.pinGuardGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-pin-partial',
            `🔐 防犯ガード（${ach.bestPinGuardCount}/${pinGuardGoal}）`
          )
        );
      } else if (isShopEp && ach.bestShopCount > 0) {
        const shopGoal = ach.shopGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-shop-partial',
            `🔍 チェック印（${ach.bestShopCount}/${shopGoal}）`
          )
        );
      } else if (isDialEp && ach.bestDialCount > 0) {
        const parts = ['#', '9', '1', '1', '0'].slice(0, ach.bestDialCount).join('');
        const dialGoal = ach.dialGoal || 5;
        achBar.appendChild(
          el(
            'span',
            'achievement-pill achievement-pill-dial-partial',
            `📞 ダイヤル「${parts}」（${ach.bestDialCount}/${dialGoal}）`
          )
        );
      } else if (ach.bestApples > 0) {
        const appleIcons = '🍎'.repeat(ach.bestApples);
        const appleLabel =
          ach.appleGoal > 0
            ? `${appleIcons}（${ach.bestApples}/${ach.appleGoal}）`
            : appleIcons;
        achBar.appendChild(
          el('span', 'achievement-pill achievement-pill-apple', appleLabel)
        );
      }
      card.appendChild(achBar);
    }
  }

  return card;
}

/**
 * Build the story experience explanation card (ストーリー体験（全15話）+進捗).
 * @param {{ clearedCount: number, totalCount: number, allCleared: boolean, nextEpisode: Record<string, string>|null, context?: 'novel'|'episodes' }} opts
 * @returns {HTMLElement}
 */
function createStoryIntroCard({
  clearedCount,
  totalCount,
  allCleared,
  nextEpisode,
  context = 'novel',
}) {
  const intro = el('section', 'card episodes-intro');
  intro.appendChild(el('h2', 'section-title', 'ストーリー体験（全15話）'));

  const progressRow = el('div', 'episodes-progress-row');
  progressRow.appendChild(
    el('span', 'episodes-progress-label', `クリア進捗：${clearedCount} / ${totalCount}話`)
  );
  const track = el('div', 'episodes-progress-track');
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', String(totalCount || 15));
  track.setAttribute('aria-valuenow', String(clearedCount));
  const fill = el('div', 'episodes-progress-fill');
  const pct = totalCount > 0 ? Math.round((clearedCount / totalCount) * 100) : 0;
  fill.style.width = `${pct}%`;
  track.appendChild(fill);
  progressRow.appendChild(track);
  intro.appendChild(progressRow);

  let leadMsg = '';
  if (allCleared) {
    leadMsg =
      '🎉 全15話のストーリーをすべてクリアしました！下のクリア済みストーリーから何度でも復習できます。';
  } else if (context === 'novel') {
    leadMsg =
      clearedCount > 0 && nextEpisode
        ? `クリアしたストーリーが下に1話ずつ表示されます。第${nextEpisode.episode_id}話をクリアすると次のストーリーに進めます。`
        : 'まずは第1話をクリアしましょう。クリアすると第2話…第15話へと順番に進めるようになり、クリアしたお話がここに1話ずつ表示されます。';
  } else {
    leadMsg =
      clearedCount > 0 && nextEpisode
        ? `第${nextEpisode.episode_id}話に挑戦できます。クリアしたお話は下から何度でも試せます。`
        : 'まずは第1話から体験してみましょう。クリアすると第2話…第15話へと順番に進めます。';
  }
  intro.appendChild(el('p', 'muted-note', leadMsg));
  return intro;
}

/**
 * Build the cleared stories replay section (one story per row, never side-by-side).
 * @param {Array<Record<string, string>>} clearedEpisodes
 * @param {{ currentEpisodeId?: string | null }} [options]
 * @returns {HTMLElement | null}
 */
function createClearedStoriesSection(clearedEpisodes, { currentEpisodeId = null } = {}) {
  if (!clearedEpisodes.length) return null;

  const clearedSection = el('section', 'series-section');
  const headingBox = el('div', 'series-heading-box');
  headingBox.appendChild(
    el('h3', 'series-heading', 'クリアしたストーリー（何度でも試せます）')
  );
  headingBox.appendChild(
    el(
      'p',
      'series-desc',
      'クリアしたストーリーからこれまでの分を1話ずつ何度でも試せます。'
    )
  );
  clearedSection.appendChild(headingBox);

  const grid = el('div', 'episodes-grid is-single-tile');
  [...clearedEpisodes].reverse().forEach((ep) => {
    grid.appendChild(
      createEpisodeTileCard(ep, { mode: 'cleared', currentEpisodeId })
    );
  });
  clearedSection.appendChild(grid);
  return clearedSection;
}

/**
 * Render the story explanation tile and ONLY cleared stories below the currently open story.
 * @param {HTMLElement | null} container
 * @param {Record<string, string> | null | undefined} currentEpisode
 * @returns {boolean}
 */
function renderStoryTilesBelowNovel(container, currentEpisode) {
  if (!container) return false;
  container.innerHTML = '';

  const { nextEpisode, clearedEpisodes, clearedCount, totalCount, allCleared } =
    getProgressionState();

  container.appendChild(
    createStoryIntroCard({
      clearedCount,
      totalCount,
      allCleared,
      nextEpisode,
      context: 'novel',
    })
  );

  const currentEpisodeId = String(
    currentEpisode?.episode_id || appState.lastEpisodeId || ''
  ).trim();
  const clearedSection = createClearedStoriesSection(clearedEpisodes, {
    currentEpisodeId,
  });
  if (clearedSection) {
    container.appendChild(clearedSection);
  }

  return true;
}

/**
 * Render Episode List into the dedicated episodes view (game-style sequential progression).
 */
function renderEpisodesList() {
  const container = elements.episodesContainer;
  if (!container) return;
  container.innerHTML = '';

  const { nextEpisode, clearedEpisodes, clearedCount, totalCount, allCleared } =
    getProgressionState();

  container.appendChild(
    createStoryIntroCard({
      clearedCount,
      totalCount,
      allCleared,
      nextEpisode,
      context: 'episodes',
    })
  );

  if (nextEpisode) {
    const nextIdNum = Number.parseInt(nextEpisode.episode_id, 10);
    let sectionHeading = '次に挑戦するストーリー';
    let sectionDesc = 'このお話をクリアすると、次のストーリーに進めます。';
    if (clearedCount === 0) {
      sectionHeading = '第1話からはじめよう';
      sectionDesc = 'ストーリーをクリアすると、第2話…第15話へと順番に進めます。';
    } else if (nextIdNum >= 15) {
      sectionHeading = '最終ストーリーに挑戦';
      sectionDesc = 'いよいよ最後の第15話です！';
    }

    const nextSection = el('section', 'series-section');
    const headingBox = el('div', 'series-heading-box');
    headingBox.appendChild(el('h3', 'series-heading', sectionHeading));
    headingBox.appendChild(el('p', 'series-desc', sectionDesc));
    nextSection.appendChild(headingBox);

    const grid = el('div', 'episodes-grid is-single-tile');
    grid.appendChild(createEpisodeTileCard(nextEpisode, { mode: 'next' }));
    nextSection.appendChild(grid);
    container.appendChild(nextSection);
  }

  const clearedSection = createClearedStoriesSection(clearedEpisodes, {
    currentEpisodeId: appState.lastEpisodeId,
  });
  if (clearedSection) {
    container.appendChild(clearedSection);
  }

  const rulesCard = el('section', 'card home-rule-card');
  rulesCard.appendChild(el('h3', 'panel-heading', '覚えておきたい「3つの合言葉」'));
  const rulesGrid = el('div', 'three-rules-grid');
  const threeRules = [
    {
      num: '1',
      title: '疑う',
      desc: '「急いで！」「今日中！」と急かされたら一度ストップ',
    },
    {
      num: '2',
      title: '確かめる',
      desc: '届いたURLは押さず、公式アプリや裏面の電話番号から確認',
    },
    {
      num: '3',
      title: '相談する',
      desc: '迷ったら家族や #9110・188 へ相談（聞けたら大正解！）',
    },
  ];
  threeRules.forEach((rule) => {
    const chip = el('div', 'rule-chip');
    chip.appendChild(el('span', 'rule-num', rule.num));
    const textBox = el('div');
    textBox.appendChild(el('strong', '', rule.title));
    textBox.appendChild(el('p', '', rule.desc));
    chip.appendChild(textBox);
    rulesGrid.appendChild(chip);
  });
  rulesCard.appendChild(rulesGrid);
  container.appendChild(rulesCard);
}

async function initApp() {
  appState.achievements = loadAchievements();
  elements.headerBrandBtn = document.getElementById('header-brand-btn');
  elements.globalHomeBtn = document.getElementById('global-home-btn');
  elements.globalBackBtn = document.getElementById('global-back-btn');
  elements.tocContainer = document.getElementById('view-toc');
  elements.episodesContainer = document.getElementById('view-episodes');
  elements.novelContainer = document.getElementById('view-novel');
  elements.dbContainer = document.getElementById('view-db');
  elements.contactsContainer = document.getElementById('view-contacts');
  elements.hiyariContainer = document.getElementById('view-hiyari');
  elements.loadStatus = document.getElementById('app-load-status');

  const goToTitle = () => {
    appState.viewHistory = [];
    navigateTo('title', false);
  };

  // Wire persistent header navigation
  elements.headerBrandBtn?.addEventListener('click', goToTitle);
  elements.globalHomeBtn?.addEventListener('click', goToTitle);
  elements.globalBackBtn?.addEventListener('click', handleGlobalBack);

  // Wire title cover screen entry buttons (always start from Episode 1)
  const startFromTitle = () => {
    const sorted = getSortedEpisodes();
    const firstEp =
      sorted.find((e) => String(e.episode_id || '').trim() === '1') || sorted[0];
    if (firstEp) {
      startEpisodeByRecord(firstEp);
    } else {
      navigateTo('episodes', true);
    }
  };
  document.getElementById('btn-title-start')?.addEventListener('click', startFromTitle);
  document.getElementById('btn-title-start-sub')?.addEventListener('click', startFromTitle);
  document.getElementById('btn-title-db')?.addEventListener('click', () => {
    knowledgeDbView?.clearEpisodeFilter();
    navigateTo('db', true);
  });
  document.getElementById('btn-title-contacts')?.addEventListener('click', () => {
    navigateTo('contacts', true);
  });
  document.getElementById('btn-title-hiyari')?.addEventListener('click', () => {
    hiyariView?.showPage('menu', { scroll: false });
    hiyariView?.refresh();
    navigateTo('hiyari', true);
  });

  // Initialize views
  novelEngine = new NovelEngine(elements.novelContainer, {
    onNavigateToc: () => navigateTo('episodes', false),
    onNavigateEpisodes: () => navigateTo('episodes', false),
    getNextEpisode: (ep) => getNextEpisodeAfter(ep),
    onStartNextEpisode: (ep) => startEpisodeByRecord(ep),
    onMountStoryTiles: (container, currentEpisode) =>
      renderStoryTilesBelowNovel(container, currentEpisode),
    onNavigateDb: (episodeId) => {
      if (episodeId) {
        knowledgeDbView?.filterByEpisode(episodeId);
      } else {
        knowledgeDbView?.clearEpisodeFilter();
      }
      navigateTo('db', true);
    },
    onEpisodeComplete: (summary) => saveEpisodeAchievement(summary),
  });
  knowledgeDbView = new KnowledgeDbView(elements.dbContainer, {
    onOpenEpisode: (episodeId) => {
      const ep = appState.episodes.find(
        (e) => String(e.episode_id || '').trim() === String(episodeId).trim()
      );
      if (ep) {
        appState.lastEpisodeId = String(ep.episode_id || '').trim();
        navigateTo('novel', true);
        novelEngine.startEpisode(ep);
      }
    },
  });
  contactsView = new ContactsView(elements.contactsContainer, {
    onNavigateTitle: goToTitle,
  });
  hiyariView = new HiyariView(elements.hiyariContainer, {
    onOpenEpisode: (episodeId) => {
      const ep = appState.episodes.find(
        (e) => String(e.episode_id || '').trim() === String(episodeId).trim()
      );
      if (ep) {
        appState.lastEpisodeId = String(ep.episode_id || '').trim();
        navigateTo('novel', true);
        novelEngine.startEpisode(ep);
      }
    },
    onOpenDb: (episodeId) => {
      if (episodeId) {
        knowledgeDbView?.filterByEpisode(episodeId);
      } else {
        knowledgeDbView?.clearEpisodeFilter();
      }
      navigateTo('db', true);
    },
    onOpenContacts: () => {
      navigateTo('contacts', true);
    },
    getAchievements: () => appState.achievements,
  });

  navigateTo('title', false);

  try {
    const [episodes, knowledgeRecords] = await Promise.all([
      loadCSV('./data/episodes.csv'),
      loadCSV('./data/knowledge_db.csv'),
    ]);

    appState.episodes = episodes;
    appState.knowledgeRecords = knowledgeRecords;

    renderTocView();
    renderEpisodesList();
    knowledgeDbView.setEpisodes(episodes);
    knowledgeDbView.setRecords(knowledgeRecords);

    if (elements.loadStatus) {
      elements.loadStatus.hidden = true;
    }
  } catch (err) {
    if (elements.loadStatus) {
      elements.loadStatus.hidden = false;
      elements.loadStatus.className = 'card info-panel info-panel-amber';
      elements.loadStatus.innerHTML = '';
      elements.loadStatus.appendChild(
        el(
          'p',
          'panel-body',
          `データの読み込みで問題が起きました。ローカルで確認する場合は「python -m http.server」などのWebサーバー経由で開いてください。（詳細: ${err.message}）`
        )
      );
    }
  }

  window.addEventListener('pagehide', () => novelEngine?.stopSpeech());
  window.addEventListener('beforeunload', () => novelEngine?.stopSpeech());
}

document.addEventListener('DOMContentLoaded', initApp);
