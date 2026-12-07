/**
 * Pillar 2: スマホの知恵袋（4つの柱・記事フォーマット・ストーリー逆引き）View
 */

const CATEGORY_CONFIG = [
  {
    id: 'cat1',
    name: '1. 詐欺を見破る「鉄則」',
    purpose: '共通する手口や心理操作のパターンを知る',
    mindset: '「冷静なときに全体像を掴みたい」',
    avatar: './data/scenarios/05/ep5_01.jpg',
    avatarAlt: '第5話の主人公のイラスト',
    colorClass: 'cat-1',
  },
  {
    id: 'cat2',
    name: '2. 場面別の「対処・切り返し術」',
    purpose: '電話・SMS・SNSでの具体的な行動を知る',
    mindset: '「いざ来たときにどう動けばいい？」',
    avatar: './data/scenarios/01/ep1_01.jpg',
    avatarAlt: '第1話の主人公のイラスト',
    colorClass: 'cat-2',
  },
  {
    id: 'cat3',
    name: '3. 事前防御の「スマホ・電話設定」',
    purpose: '詐欺の入口そのものを物理的に塞ぐ',
    mindset: '「今のうちに設定しておきたい」',
    avatar: './data/scenarios/04/ep4_01_relax.jpg',
    avatarAlt: '第4話の主人公のイラスト',
    colorClass: 'cat-3',
  },
  {
    id: 'cat4',
    name: '4. 家族・周囲との「合言葉・ルール」',
    purpose: '一人で抱え込まず相談できる環境を作る',
    mindset: '「自分や親を守る仕組みを作りたい」',
    avatar: './data/scenarios/06/ep6_01_relax.jpg',
    avatarAlt: '第6話の主人公のイラスト',
    colorClass: 'cat-4',
  },
];

function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== '') node.textContent = text;
  return node;
}

export class KnowledgeDbView {
  /**
   * @param {HTMLElement} container
   * @param {{ onOpenEpisode?: (episodeId: string) => void }} [options]
   */
  constructor(container, options = {}) {
    this.container = container;
    this.onOpenEpisode = options.onOpenEpisode || null;
    this.records = [];
    this.episodesById = new Map();
    this.selectedCategory = 'ALL';
    this.selectedEpisodeId = '';
    this.searchKeyword = '';
  }

  /**
   * Filter knowledge DB records to those related to a specific episode.
   * @param {string|number} episodeId
   */
  filterByEpisode(episodeId) {
    this.selectedEpisodeId = String(episodeId || '').trim();
    this.selectedCategory = 'ALL';
    this.searchKeyword = '';
    this.render();
  }

  /**
   * Clear any active episode filter.
   */
  clearEpisodeFilter() {
    if (!this.selectedEpisodeId) return;
    this.selectedEpisodeId = '';
    this.render();
  }

  /**
   * Store episode metadata for reverse-link button labels.
   * @param {Array<Record<string, string>>} episodes
   */
  setEpisodes(episodes) {
    this.episodesById = new Map();
    (episodes || []).forEach((ep) => {
      const id = String(ep.episode_id || '').trim();
      if (id) {
        this.episodesById.set(id, ep);
      }
    });
  }

  /**
   * Set loaded CSV records and render.
   * @param {Array<Record<string, string>>} records
   */
  setRecords(records) {
    this.records = records || [];
    this.render();
  }

  /**
   * Filter records according to current UI controls.
   */
  getFilteredRecords() {
    const kw = this.searchKeyword.trim().toLowerCase();
    return this.records.filter((rec) => {
      if (this.selectedEpisodeId) {
        const relatedIds = String(rec.related_episodes || '')
          .split('|')
          .map((s) => s.trim())
          .filter(Boolean);
        if (!relatedIds.includes(this.selectedEpisodeId)) {
          return false;
        }
      }
      if (
        this.selectedCategory !== 'ALL' &&
        String(rec.category_id || '').trim() !== this.selectedCategory
      ) {
        return false;
      }
      if (kw) {
        const haystack = [
          rec.category_name,
          rec.title,
          rec.conclusion,
          rec.reason,
          rec.action,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }

  render() {
    this.container.innerHTML = '';

    // Intro Card
    const intro = el('section', 'card db-intro-card');
    intro.appendChild(el('h2', 'section-title', '📚 スマホの知恵袋'));
    intro.appendChild(
      el(
        'p',
        'lead-text',
        'ストーリーで体験した学びを「実生活で反射的に動ける力」に変えるため、4つの柱でわかりやすくまとめました。'
      )
    );
    this.container.appendChild(intro);

    // Active episode-filter banner (when navigated from a story)
    if (this.selectedEpisodeId) {
      const ep = this.episodesById.get(this.selectedEpisodeId);
      const epBanner = el('section', 'card info-panel info-panel-teal db-episode-banner');
      const epLabel = ep?.episode_title
        ? `第${this.selectedEpisodeId}話「${ep.episode_title}」に関連する知恵袋`
        : `第${this.selectedEpisodeId}話に関連する知恵袋`;
      epBanner.appendChild(el('h3', 'panel-heading', `📌 ${epLabel}`));
      const showAllBtn = el('button', 'btn btn-outline btn-small', 'すべての知恵袋を見る');
      showAllBtn.type = 'button';
      showAllBtn.addEventListener('click', () => {
        this.selectedEpisodeId = '';
        this.render();
      });
      epBanner.appendChild(showAllBtn);
      this.container.appendChild(epBanner);
    }

    // Results list container (placed at top when filtering by episode)
    const cardsContainer = el('div', 'chiebukuro-list');
    if (this.selectedEpisodeId) {
      this.container.appendChild(cardsContainer);
    }

    // 4-Category Selector Grid
    const catSection = el('section', 'card db-summary-card');
    const catHead = el('div', 'db-summary-head');
    catHead.appendChild(el('h3', 'panel-heading', '4つのカテゴリから探す'));
    catHead.appendChild(
      el('span', 'db-total-pill', `全 ${this.records.length} 項目`)
    );
    catSection.appendChild(catHead);

    const catGrid = el('div', 'chiebukuro-cat-grid');
    CATEGORY_CONFIG.forEach((cfg) => {
      const count = this.records.filter(
        (r) => String(r.category_id || '').trim() === cfg.id
      ).length;
      const isSelected = this.selectedCategory === cfg.id;

      const catBtn = el(
        'button',
        `chiebukuro-cat-card ${cfg.colorClass} ${isSelected ? 'is-selected' : ''}`
      );
      catBtn.type = 'button';
      catBtn.addEventListener('click', () => {
        this.selectedCategory = this.selectedCategory === cfg.id ? 'ALL' : cfg.id;
        this.render();
      });

      const avatarWrap = el('div', 'chiebukuro-cat-avatar-wrap');
      const avatar = document.createElement('img');
      avatar.className = 'chiebukuro-cat-avatar';
      avatar.src = cfg.avatar;
      avatar.alt = cfg.avatarAlt;
      avatar.loading = 'lazy';
      avatar.addEventListener('error', () => {
        avatarWrap.hidden = true;
      });
      avatarWrap.appendChild(avatar);
      catBtn.appendChild(avatarWrap);

      const catBody = el('div', 'chiebukuro-cat-body');
      const topLine = el('div', 'chiebukuro-cat-top');
      topLine.appendChild(el('span', 'chiebukuro-cat-title', cfg.name));
      topLine.appendChild(el('span', 'chiebukuro-cat-count', `${count}件`));
      catBody.appendChild(topLine);
      catBody.appendChild(el('p', 'chiebukuro-cat-purpose', cfg.purpose));
      catBody.appendChild(el('p', 'chiebukuro-cat-mindset', cfg.mindset));
      catBtn.appendChild(catBody);

      catGrid.appendChild(catBtn);
    });
    catSection.appendChild(catGrid);
    this.container.appendChild(catSection);

    // Filter & Search Controls
    const filterSection = el('section', 'card db-filter-card');
    filterSection.appendChild(el('h3', 'panel-heading', '絞り込み・キーワード検索'));

    const pillRow = el('div', 'filter-pill-row');
    const allPill = el(
      'button',
      `filter-pill ${this.selectedCategory === 'ALL' ? 'is-active' : ''}`,
      'すべて'
    );
    allPill.type = 'button';
    allPill.addEventListener('click', () => {
      this.selectedCategory = 'ALL';
      this.selectedEpisodeId = '';
      this.render();
    });
    pillRow.appendChild(allPill);

    CATEGORY_CONFIG.forEach((cfg) => {
      const pill = el(
        'button',
        `filter-pill ${this.selectedCategory === cfg.id ? 'is-active' : ''}`,
        cfg.name
      );
      pill.type = 'button';
      pill.addEventListener('click', () => {
        this.selectedCategory = cfg.id;
        this.render();
      });
      pillRow.appendChild(pill);
    });
    filterSection.appendChild(pillRow);

    const searchWrap = el('div', 'control-group');
    const searchLabel = el('label', 'control-label', 'キーワードで探す');
    searchLabel.setAttribute('for', 'db-search-input');
    const searchInput = document.createElement('input');
    searchInput.id = 'db-search-input';
    searchInput.type = 'search';
    searchInput.className = 'text-input';
    searchInput.placeholder =
      '例：ビデオ通話、#9110、国際電話、合言葉、二段階認証 など';
    searchInput.value = this.searchKeyword;
    searchInput.addEventListener('input', (e) => {
      this.searchKeyword = e.target.value;
      this.renderCardsOnly(cardsContainer, resultCountEl);
    });
    searchWrap.appendChild(searchLabel);
    searchWrap.appendChild(searchInput);
    filterSection.appendChild(searchWrap);

    const statusBar = el('div', 'db-status-bar');
    const resultCountEl = el('p', 'db-result-count');
    statusBar.appendChild(resultCountEl);

    if (
      this.selectedCategory !== 'ALL' ||
      this.selectedEpisodeId !== '' ||
      this.searchKeyword.trim() !== ''
    ) {
      const resetBtn = el('button', 'btn btn-outline btn-small', '条件をリセット');
      resetBtn.type = 'button';
      resetBtn.addEventListener('click', () => {
        this.selectedCategory = 'ALL';
        this.selectedEpisodeId = '';
        this.searchKeyword = '';
        this.render();
      });
      statusBar.appendChild(resetBtn);
    }

    filterSection.appendChild(statusBar);
    this.container.appendChild(filterSection);

    // Results list container (normal order when not filtering by episode)
    if (!this.selectedEpisodeId) {
      this.container.appendChild(cardsContainer);
    }

    this.renderCardsOnly(cardsContainer, resultCountEl);
  }

  /**
   * Re-render only the cards and result count without losing focus on search input.
   */
  renderCardsOnly(cardsContainer, resultCountEl) {
    const filtered = this.getFilteredRecords();
    resultCountEl.textContent = `表示中：${filtered.length} 件（全 ${this.records.length} 件）`;
    cardsContainer.innerHTML = '';

    if (filtered.length === 0) {
      const empty = el('div', 'card state-box');
      empty.appendChild(
        el(
          'p',
          'lead-text',
          '当てはまる記事が見つかりませんでした。検索のことばを変えるか、絞り込みを「すべて」に戻してみてください。'
        )
      );
      cardsContainer.appendChild(empty);
      return;
    }

    filtered.forEach((rec) => {
      const catCfg = CATEGORY_CONFIG.find(
        (c) => c.id === String(rec.category_id || '').trim()
      );
      const colorClass = catCfg ? catCfg.colorClass : 'cat-1';

      const card = el('article', 'card chiebukuro-article');

      // Header: small character illustration + category badge + question/statement title
      const head = el('div', 'chiebukuro-card-head');

      if (rec.image) {
        const thumbWrap = el('div', 'chiebukuro-thumb-wrap');
        const img = document.createElement('img');
        img.className = 'chiebukuro-thumb';
        img.src = rec.image;
        img.alt = rec.image_alt || rec.title || '';
        img.loading = 'lazy';
        img.addEventListener('error', () => {
          thumbWrap.hidden = true;
        });
        thumbWrap.appendChild(img);
        head.appendChild(thumbWrap);
      }

      const headInfo = el('div', 'chiebukuro-head-info');
      const badgeRow = el('div', 'chiebukuro-badge-row');
      badgeRow.appendChild(
        el(
          'span',
          `badge badge-cat ${colorClass}`,
          rec.category_name || (catCfg ? catCfg.name : '')
        )
      );
      headInfo.appendChild(badgeRow);
      headInfo.appendChild(el('h3', 'chiebukuro-title', rec.title || ''));
      head.appendChild(headInfo);
      card.appendChild(head);

      // 1. 結論
      if (rec.conclusion) {
        const conclusionBox = el('div', 'chiebukuro-conclusion');
        conclusionBox.appendChild(
          el('h4', 'chiebukuro-block-label', '✅ 結論')
        );
        conclusionBox.appendChild(
          el('p', 'chiebukuro-conclusion-text', rec.conclusion)
        );
        card.appendChild(conclusionBox);
      }

      // 2. 理由・手口の裏側
      if (rec.reason) {
        const reasonBox = el('div', 'chiebukuro-reason');
        reasonBox.appendChild(
          el('h4', 'chiebukuro-block-label', '🔍 理由・手口の裏側')
        );
        reasonBox.appendChild(el('p', 'chiebukuro-reason-text', rec.reason));
        card.appendChild(reasonBox);
      }

      // 3. 今日からできるアクション
      if (rec.action) {
        const actionBox = el('div', 'chiebukuro-action');
        actionBox.appendChild(
          el('h4', 'chiebukuro-block-label', '👉 今日からできるアクション')
        );
        actionBox.appendChild(el('p', 'chiebukuro-action-text', rec.action));
        card.appendChild(actionBox);
      }

      // 4. 関連するストーリーを試す（逆引きリンク）
      const relatedIds = String(rec.related_episodes || '')
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      if (this.onOpenEpisode && relatedIds.length > 0) {
        const relatedBox = el('div', 'chiebukuro-related');
        relatedBox.appendChild(
          el('h4', 'chiebukuro-related-label', '🎮 関連するストーリーを試す')
        );
        const btnRow = el('div', 'chiebukuro-related-btns');
        relatedIds.forEach((epId) => {
          const ep = this.episodesById.get(epId);
          const label = ep?.episode_title
            ? `▶ 第${epId}話「${ep.episode_title}」`
            : `▶ 第${epId}話を体験する`;
          const btn = el(
            'button',
            'btn btn-outline btn-small chiebukuro-story-btn',
            label
          );
          btn.type = 'button';
          btn.addEventListener('click', () => {
            this.onOpenEpisode(epId);
          });
          btnRow.appendChild(btn);
        });
        relatedBox.appendChild(btnRow);
        card.appendChild(relatedBox);
      }

      cardsContainer.appendChild(card);
    });
  }
}
