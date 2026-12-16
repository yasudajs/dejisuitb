import { loadCSV } from './csvParser.js';
import { NovelEngine } from './novelEngine.js?v=20261216-2';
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

function getSortedEpisodes() {
  return [...appState.episodes].sort(
    (a, b) => Number.parseInt(a.episode_id, 10) - Number.parseInt(b.episode_id, 10)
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
  const storyCleared = Boolean(prev.storyCleared || thisRunCleared);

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

let activeResetModal = null;
let resetModalTriggerEl = null;

function handleResetModalKeyDown(event) {
  if (event.key === 'Escape') {
    closeResetConfirmModal(true);
  }
}

function clearAllAchievements() {
  appState.achievements = {};
  try {
    window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
  } catch {
    // Ignore storage quota or private browsing errors
  }
  renderTocView();
  renderEpisodesList({ resetNotice: 'クリア実績を消去しました。' });
  hiyariView?.refresh();
}

function closeResetConfirmModal(restoreFocus = true) {
  document.removeEventListener('keydown', handleResetModalKeyDown);
  if (activeResetModal) {
    activeResetModal.remove();
    activeResetModal = null;
  }
  if (restoreFocus && resetModalTriggerEl?.isConnected) {
    resetModalTriggerEl.focus();
  }
  resetModalTriggerEl = null;
}

function openResetConfirmModal(triggerEl) {
  closeResetConfirmModal(false);
  resetModalTriggerEl = triggerEl || null;

  const backdrop = el('div', 'reset-confirm-backdrop');
  const modal = el('div', 'reset-confirm-modal');
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'reset-confirm-title');
  modal.setAttribute('aria-describedby', 'reset-confirm-desc');

  const title = el('h3', 'reset-confirm-title', 'クリア実績を消去しますか？');
  title.id = 'reset-confirm-title';
  modal.appendChild(title);

  const desc = el(
    'p',
    'reset-confirm-desc',
    'これまでに記録された全話のクリア実績や獲得バッジがすべて消去されます。この操作は元に戻せません。'
  );
  desc.id = 'reset-confirm-desc';
  modal.appendChild(desc);

  const actions = el('div', 'reset-confirm-actions');

  const confirmBtn = el('button', 'btn btn-medium btn-danger', '消去する');
  confirmBtn.type = 'button';
  confirmBtn.addEventListener('click', () => {
    closeResetConfirmModal(false);
    clearAllAchievements();
  });

  const cancelBtn = el('button', 'btn btn-medium btn-outline', 'キャンセル');
  cancelBtn.type = 'button';
  cancelBtn.addEventListener('click', () => closeResetConfirmModal(true));

  actions.appendChild(confirmBtn);
  actions.appendChild(cancelBtn);
  modal.appendChild(actions);

  backdrop.appendChild(modal);
  backdrop.addEventListener('click', (event) => {
    if (event.target === backdrop) closeResetConfirmModal(true);
  });

  document.body.appendChild(backdrop);
  activeResetModal = backdrop;
  document.addEventListener('keydown', handleResetModalKeyDown);
  cancelBtn.focus();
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
  closeResetConfirmModal(false);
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
 * @returns {HTMLElement}
 */
function createEpisodeTileCard(ep) {
  const isPlayable = ep.status === 'playable';
  const episodeIdStr = String(ep.episode_id || '').trim();
  const ach = appState.achievements[episodeIdStr];

  const card = el(
    'article',
    `card episode-card ${isPlayable ? 'is-playable' : 'is-dummy'}`
  );
  card.dataset.episodeId = episodeIdStr;

  const topRow = el('div', 'episode-card-top');
  topRow.appendChild(el('span', 'episode-num', `第${ep.episode_id}話`));
  topRow.appendChild(el('span', 'badge badge-category', ep.category));
  if (!isPlayable) {
    topRow.appendChild(el('span', 'badge badge-dummy', '準備中'));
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

  const btn = el(
    'button',
    `btn btn-large ${isPlayable ? 'btn-primary' : 'btn-outline'}`,
    isPlayable ? `▶ 第${ep.episode_id}話を体験する` : '概要を見る（準備中）'
  );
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
 * Render Episode List grouped by Series A and Series B into a target container.
 * @param {HTMLElement | null} container
 * @param {{ isPostStory?: boolean, resetNotice?: string }} [options]
 */
function renderEpisodesTilesInto(
  container,
  { isPostStory = false, resetNotice = '' } = {}
) {
  if (!container) return;
  container.innerHTML = '';

  const intro = el(
    'section',
    `card episodes-intro${isPostStory ? ' post-story-episodes-intro' : ''}`
  );
  if (isPostStory) {
    const introHeader = el('div', 'post-story-intro-header');
    const introText = el('div', 'post-story-intro-text');
    introText.appendChild(el('h2', 'section-title', '別のお話も体験してみよう（全15話）'));
    introText.appendChild(
      el(
        'p',
        'muted-note post-story-intro-note',
        '下のタイルから気になるお話を選べます。'
      )
    );
    introHeader.appendChild(introText);
    intro.appendChild(introHeader);
  } else {
    intro.appendChild(el('h2', 'section-title', 'ストーリー体験（全15話）'));
    intro.appendChild(
      el(
        'p',
        'muted-note',
        '第1話から第15話まで、気になるお話をどれでも選んで体験できます。'
      )
    );
  }
  container.appendChild(intro);

  const sortedEpisodes = getSortedEpisodes();

  SERIES_GROUPS.forEach((group) => {
    const groupEpisodes = sortedEpisodes.filter((ep) =>
      (ep.series || '').startsWith(group.prefix)
    );
    if (!groupEpisodes.length) return;

    const section = el('section', 'series-section');
    const headingBox = el('div', 'series-heading-box');
    headingBox.appendChild(el('h3', 'series-heading', group.heading));
    headingBox.appendChild(el('p', 'series-desc', group.desc));
    section.appendChild(headingBox);

    const grid = el('div', 'episodes-grid');
    groupEpisodes.forEach((ep) => {
      grid.appendChild(createEpisodeTileCard(ep));
    });
    section.appendChild(grid);
    container.appendChild(section);
  });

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

  if (!isPostStory) {
    const resetArea = el('div', 'episodes-reset-area');
    const resetBtn = el(
      'button',
      'btn btn-medium btn-danger-outline episodes-reset-btn',
      'クリア実績を消去'
    );
    resetBtn.type = 'button';
    resetBtn.id = 'btn-reset-achievements';

    const resetStatus = el('p', 'episodes-reset-status', resetNotice);
    resetStatus.setAttribute('role', 'status');
    resetStatus.setAttribute('aria-live', 'polite');
    resetStatus.hidden = !resetNotice;

    resetBtn.addEventListener('click', () => {
      if (Object.keys(appState.achievements).length === 0) {
        resetStatus.textContent = '現在、消去するクリア実績はありません。';
        resetStatus.hidden = false;
        return;
      }
      openResetConfirmModal(resetBtn);
    });

    resetArea.appendChild(resetBtn);
    resetArea.appendChild(resetStatus);
    container.appendChild(resetArea);
  }
}

/**
 * Render Episode List into the dedicated episodes view.
 * @param {{ resetNotice?: string }} [options]
 */
function renderEpisodesList(options = {}) {
  renderEpisodesTilesInto(elements.episodesContainer, {
    isPostStory: false,
    ...options,
  });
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

  // Wire title cover screen entry buttons
  const startFromTitle = () => {
    navigateTo('episodes', true);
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
    onMountPostStoryTiles: (container) =>
      renderEpisodesTilesInto(container, { isPostStory: true }),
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
