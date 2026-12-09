/**
 * みんなのひやり帖 View
 * 利用者の「ひやり」体験投稿・共感・アプリ＆利用者の成長（免疫）システム
 */

const STORAGE_KEY = 'moshimo_hiyari_v1';

const CATEGORY_LIST = [
  {
    id: 'phone',
    label: '変な電話がきた',
    shortLabel: '電話',
    sub: '家族・警察・市役所・知らない番号など',
    icon: '📞',
    episodeId: '11',
    relatedEpisodes: ['5', '6', '11', '15'],
    sproutTip: '「電話はいったん切って、合言葉か元の番号で確認」のお守りが育ちました！',
  },
  {
    id: 'sms',
    label: 'SMS・メールが届いた',
    shortLabel: 'SMS・メール',
    sub: '宅配の不在通知・カード・料金未納など',
    icon: '✉️',
    episodeId: '1',
    relatedEpisodes: ['1', '2', '3', '4'],
    sproutTip: '「届いた青いURLは押さず、公式アプリや家族に確認」のお守りが育ちました！',
  },
  {
    id: 'popup',
    label: '画面に警告・広告が出た',
    shortLabel: '警告・広告',
    sub: 'ウイルス警告音・有名人の投資広告など',
    icon: '⚠️',
    episodeId: '9',
    relatedEpisodes: ['9', '13'],
    sproutTip: '「警告音や×ボタンは触らず、画面を閉じて一呼吸」のお守りが育ちました！',
  },
  {
    id: 'sns',
    label: 'SNSで誘われた',
    shortLabel: 'SNSの誘い',
    sub: '投資グループ・やさしい海外の人の誘いなど',
    icon: '💬',
    episodeId: '12',
    relatedEpisodes: ['7', '8', '10', '12', '14'],
    sproutTip: '「うまい話や特別枠は、まず家族や188に相談」のお守りが育ちました！',
  },
  {
    id: 'other',
    label: 'その他・ちょっとモヤモヤ',
    shortLabel: '操作・モヤモヤ',
    sub: '操作で困ったこと・聞いてほしいこと',
    icon: '💭',
    episodeId: '15',
    relatedEpisodes: ['1', '5', '10', '15'],
    sproutTip: '「モヤモヤを言葉にできただけで、次の備えがぐっと強くなりました！」',
  },
];

const CATEGORY_MAP = Object.fromEntries(CATEGORY_LIST.map((c) => [c.id, c]));

const FEELING_OPTIONS = [
  { tag: '急かされて焦った', label: '💦 急かされて焦った' },
  { tag: '本物そっくりで迷った', label: '🤔 本物そっくりで迷った' },
  { tag: '電話を切った・閉じた', label: '✋ 電話を切った・画面を閉じた' },
  { tag: '家族や窓口に相談した', label: '👪 家族や窓口に相談した' },
  { tag: 'ひやりとした（未遂）', label: '💡 ひやりとした（未遂）' },
  { tag: '押しそうで恥ずかしかった', label: '😳 押しそうで恥ずかしかった' },
];

const QUICK_SNIPPETS = [
  {
    label: '＋「送電停止」と焦らされた',
    text: '「電気を止めます」と急かされて焦りましたが、紙の検針票の番号で確かめました。',
  },
  {
    label: '＋「無料点検」を近所に確認した',
    text: '「屋根の無料点検」と電話がきましたが、ご近所さんに聞いて怪しいと気づき断りました。',
  },
  {
    label: '＋「当選」の手数料に気づいた',
    text: '旅行券が当たったとメッセージが来ましたが、受取手数料を求められておかしいと気づきました。',
  },
];

const VOICE_DEMO_SAMPLES = [
  {
    category: 'sms',
    text: '電力会社を名乗るメールで「未納のため本日中に送電を停止します」と届きました。慌てて押しそうになりましたが、毎月の紙の検針票にある会社名やロゴと違っていて、問い合わせ番号にかけ直したら偽物だとわかりました。',
  },
  {
    category: 'phone',
    text: '市役所の健康保険課を名乗る電話で「医療費の還付金があるので、近くのスーパーのATMで手続きしてください」と言われました。ATMで還付金は受け取れないと講座で聞いたのを思い出し、すぐ電話を切りました。',
  },
  {
    category: 'popup',
    text: '天気予報を見ていたら「スマホの電池が危険！今すぐ無料クリーナーを入れて」と点滅する画面が出ました。驚いて孫に画面を見せたら「広告だから消して大丈夫」と教えてもらえてほっとしました。',
  },
];

const INITIAL_POSTS = [
  {
    id: 'sample-1',
    category: 'sms',
    authorLabel: '陽だまりさん（70代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: '「電気料金が未納のため本日中に送電を停止します」とメールが届きました。口座引き落としのはずなのにと焦りましたが、紙の検針票に書かれたお客様番号と窓口へ直接電話して確かめたら、偽メールだとわかりました。',
    tags: ['急かされて焦った', '家族や窓口に相談した', 'ひやりとした（未遂）'],
    reply: '慌てるお気持ちの中で、紙の検針票という手元の確かな情報に戻られたのが大正解です！「今すぐ止まる」という焦らせは定番の手口ですね。',
    empathyCount: 24,
    episodeId: '1',
  },
  {
    id: 'sample-2',
    category: 'phone',
    authorLabel: 'お散歩好きさん（60代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: '「近くで工事をしていて、お宅の屋根瓦が浮いているので無料点検します」と電話がありました。親切そうに聞こえましたが、お隣さんに聞いたら同じ電話が来ていたとわかり、きっぱりお断りできました。',
    tags: ['本物そっくりで迷った', '電話を切った・閉じた', '家族や窓口に相談した'],
    reply: 'おひとりで決めずに、お隣さんへ確認された連携プレーが素晴らしいです！「無料点検」から高額な修理を迫る手口にご注意ですね。',
    empathyCount: 19,
    episodeId: '5',
  },
  {
    id: 'sample-3',
    category: 'popup',
    authorLabel: '家庭菜園さん（70代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: 'レシピを調べていたら「あなたのスマホの電池が危険！無料クリーナーで修復を」と大きな表示が出ました。押しそうになりましたが、そのまま画面を閉じて孫に聞いたら「ただの紛らわしい広告だよ」とわかり安心しました。',
    tags: ['押しそうで恥ずかしかった', '電話を切った・閉じた'],
    reply: '知らないアプリを慌てて入れずに画面を閉じられたのは百点満点です！不安をあおる電池や容量の警告広告には触れないのが一番安全です。',
    empathyCount: 17,
    episodeId: '9',
  },
  {
    id: 'sample-4',
    category: 'sns',
    authorLabel: 'お茶飲みさん（70代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: '「フォロワー感謝キャンペーンで温泉ペア旅行券が当選！受取手数料の登録を」とメッセージが届きました。少し嬉しくなりましたが、「当選したのにお金やカード情報を入力するのはおかしい」と思い直し、そのままブロックしました。',
    tags: ['ひやりとした（未遂）', '電話を切った・閉じた'],
    reply: '嬉しい気持ちをぐっと抑えて「当選なのにお金を払うのはおかしい」と立ち止まれた判断力が素晴らしいです！',
    empathyCount: 14,
    episodeId: '10',
  },
  {
    id: 'sample-5',
    category: 'other',
    authorLabel: 'まちの見守りさん（50代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: 'ポストに入っていたチラシのQRコードを読み込んだら「町内アンケート謝礼5,000円」と出て銀行口座の入力を求められました。怪しいと感じてすぐ画面を閉じ、地域のスマホ相談会でみんなにも注意を共有しました。',
    tags: ['本物そっくりで迷った', '家族や窓口に相談した'],
    reply: 'QRコードの先でも、理由なく口座番号を聞いてきたら要注意です！地域の仲間とすぐ共有してくださったのもとても心強いです。',
    empathyCount: 11,
    episodeId: '3',
  },
  {
    id: 'sample-6',
    category: 'phone',
    authorLabel: 'みずきさん（60代）',
    dateLabel: 'みんなの体験',
    isUser: false,
    text: '市役所の職員を名乗る人から「医療費の還付金があります。今日が期限なのでスーパーのATMから電話してください」と連絡が来ました。ATMの前まで行きましたが、「ATMで還付金は戻らない」という貼り紙を見て電話を切りました。',
    tags: ['急かされて焦った', '電話を切った・閉じた', 'ひやりとした（未遂）'],
    reply: 'ATMの前でしっかり踏みとどまられたのが本当に素晴らしいです！「ATMで還付金」は100%詐欺なので、そのまま切って大正解です。',
    empathyCount: 16,
    episodeId: '15',
  },
];

const GROWTH_RANKS = [
  {
    level: 1,
    min: 0,
    next: 25,
    badge: 'Lv.1',
    title: '🌱 はじめの一歩さん',
    message: 'まずは「ひやり」を知るところから。体験を1つ読んだり投稿したりすると、お守りの芽がぐんぐん育ちます。',
  },
  {
    level: 2,
    min: 25,
    next: 60,
    badge: 'Lv.2',
    title: '🍀 立ち止まり上手さん',
    message: '怪しい合図に気づく力が育ってきました！いろんな場面のストーリーもあわせて体験してみましょう。',
  },
  {
    level: 3,
    min: 60,
    next: 110,
    badge: 'Lv.3',
    title: '🌼 違和感みつけ名人',
    message: '電話やSMSの「おかしいな？」を見抜く免疫がしっかりついてきました。体験の共有も心強いです！',
  },
  {
    level: 4,
    min: 110,
    next: 180,
    badge: 'Lv.4',
    title: '🌻 まちのお守りサポーター',
    message: 'たくさんの場面に対応できる頼もしい知識が身につきました！まわりのご家族とも合言葉を話せますね。',
  },
  {
    level: 5,
    min: 180,
    next: null,
    badge: 'Lv.5',
    title: '🌳 もしも帖マスター（免疫ばっちり！）',
    message: 'どの場面でも落ち着いて「立ち止まる・確かめる・相談する」ができる達人です！みんなの知恵の木が大きく花開きました。',
  },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function maskPersonalInfo(rawText) {
  if (!rawText) return { masked: '', foundCount: 0 };
  let count = 0;
  let text = String(rawText);

  const phoneRegex = /(\+?\d{1,4}[-\s]?\d{2,4}[-\s]?\d{2,4}[-\s]?\d{3,4}|\b0\d{9,10}\b)/g;
  text = text.replace(phoneRegex, () => {
    count += 1;
    return '【電話番号をかくしました】';
  });

  const longNumRegex = /\d{5,}/g;
  text = text.replace(longNumRegex, () => {
    count += 1;
    return '【数字をかくしました】';
  });

  const addrRegex =
    /([一-龠ぁ-んァ-ヶ]{2,4}[都道府県])?([一-龠ぁ-んァ-ヶ]{1,5}[市区町村])([一-龠ぁ-んァ-ヶ0-9０-９\-ー丁目番地号]{2,14})/g;
  text = text.replace(addrRegex, () => {
    count += 1;
    return '【ご住所をかくしました】';
  });

  return { masked: text, foundCount: count };
}

function getRankSvg(level) {
  if (level <= 1) {
    return `
      <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#FFF7E6" stroke="#F0C99C" stroke-width="3"/>
        <ellipse cx="60" cy="92" rx="34" ry="10" fill="#E8C6A0"/>
        <path d="M60 88V62" stroke="#5A8F5E" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 66C52 58 40 58 38 66C44 74 55 72 60 66Z" fill="#82C07A"/>
        <path d="M60 62C68 52 80 54 82 62C76 70 65 68 60 62Z" fill="#68AC62"/>
        <circle cx="88" cy="34" r="6" fill="#FDE047"/>
      </svg>`;
  }
  if (level === 2) {
    return `
      <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#F3FAEE" stroke="#B7DFB4" stroke-width="3"/>
        <ellipse cx="60" cy="93" rx="36" ry="10" fill="#E4C199"/>
        <path d="M60 90V52" stroke="#4D8B55" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 68C48 56 34 58 34 68C42 78 54 75 60 68Z" fill="#7AC174"/>
        <path d="M60 60C72 48 86 50 86 60C78 70 66 67 60 60Z" fill="#5EA859"/>
        <circle cx="60" cy="44" r="9" fill="#FDE68A" stroke="#E09F3E" stroke-width="2.5"/>
        <circle cx="34" cy="34" r="5" fill="#FBBF24"/>
      </svg>`;
  }
  if (level === 3) {
    return `
      <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#FFF6EC" stroke="#F4C095" stroke-width="3"/>
        <ellipse cx="60" cy="95" rx="36" ry="9" fill="#E4C199"/>
        <path d="M60 92V54" stroke="#4D8B55" stroke-width="5" stroke-linecap="round"/>
        <path d="M60 72C48 62 35 64 36 73C44 81 55 78 60 72Z" fill="#7AC174"/>
        <path d="M60 66C72 56 85 58 84 67C76 75 65 72 60 66Z" fill="#5EA859"/>
        <circle cx="60" cy="36" r="10" fill="#FB923C"/>
        <circle cx="48" cy="44" r="9" fill="#FDBA74"/>
        <circle cx="72" cy="44" r="9" fill="#FDBA74"/>
        <circle cx="60" cy="46" r="9" fill="#FEF08A"/>
        <path d="M84 24L96 29V38C96 45 90 50 84 52C78 50 72 45 72 38V29L84 24Z" fill="#FFE4D6" stroke="#D96B43" stroke-width="2.5"/>
      </svg>`;
  }
  if (level === 4) {
    return `
      <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="#FFF5E6" stroke="#F3B878" stroke-width="3"/>
        <ellipse cx="60" cy="96" rx="38" ry="9" fill="#E2BC91"/>
        <path d="M60 94V54" stroke="#4D8B55" stroke-width="5.5" stroke-linecap="round"/>
        <path d="M60 74C46 63 32 65 34 75C42 83 54 80 60 74Z" fill="#6BB867"/>
        <path d="M60 68C74 57 88 59 86 69C78 77 66 74 60 68Z" fill="#57A153"/>
        <circle cx="60" cy="44" r="20" fill="#FBBF24"/>
        <circle cx="60" cy="44" r="11" fill="#B45309"/>
        <circle cx="56" cy="42" r="2" fill="#FFFBEB"/>
        <circle cx="64" cy="42" r="2" fill="#FFFBEB"/>
        <path d="M55 47C57 50 63 50 65 47" stroke="#FFFBEB" stroke-width="2" stroke-linecap="round"/>
        <path d="M90 22L101 27V35C101 42 95.5 47 90 49C84.5 47 79 42 79 35V27L90 22Z" fill="#DCFCE7" stroke="#2E7D4F" stroke-width="2.5"/>
      </svg>`;
  }
  return `
    <svg viewBox="0 0 120 120" width="96" height="96" aria-hidden="true">
      <circle cx="60" cy="60" r="54" fill="#FFF4E4" stroke="#E9A86B" stroke-width="3"/>
      <ellipse cx="60" cy="98" rx="40" ry="9" fill="#DFB688"/>
      <rect x="53" y="64" width="14" height="32" rx="6" fill="#9C6644"/>
      <circle cx="60" cy="48" r="26" fill="#6BB867"/>
      <circle cx="42" cy="54" r="17" fill="#7BC675"/>
      <circle cx="78" cy="54" r="17" fill="#5AA656"/>
      <circle cx="48" cy="40" r="6" fill="#FDE047"/>
      <circle cx="71" cy="44" r="6" fill="#FDA4AF"/>
      <circle cx="60" cy="30" r="6" fill="#FDBA74"/>
      <path d="M92 20L104 25V34C104 42 98 47 92 49C86 47 80 42 80 34V25L92 20Z" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
      <path d="M87 34L91 38L98 30" stroke="#B45309" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;
}

export class HiyariView {
  /**
   * @param {HTMLElement} container
   * @param {{
   *   onOpenEpisode?: (episodeId: string) => void,
   *   onOpenDb?: (episodeId: string) => void,
   *   onOpenContacts?: () => void,
   *   getAchievements?: () => Record<string, any>
   * }} options
   */
  constructor(container, options = {}) {
    this.container = container;
    this.onOpenEpisode = options.onOpenEpisode || null;
    this.onOpenDb = options.onOpenDb || null;
    this.onOpenContacts = options.onOpenContacts || null;
    this.getAchievements = options.getAchievements || (() => ({}));

    const saved = this.loadState();
    this.state = {
      activePage: 'menu',
      selectedCategory: 'phone',
      selectedTags: ['電話を切った・閉じた'],
      currentFilter: 'all',
      voiceDemoIndex: 0,
      userPosts: saved.userPosts,
      empathizedIds: saved.empathizedIds,
      lastSubmittedPost: null,
      lastGainedPoints: 0,
      isListening: false,
      recognition: null,
    };

    this.render();
  }

  showPage(page, { scroll = true } = {}) {
    const validPages = ['menu', 'growth', 'post', 'feed'];
    const nextPage = validPages.includes(page) ? page : 'menu';

    if (nextPage !== 'post' && this.state.isListening && this.state.recognition) {
      try {
        this.state.recognition.stop();
      } catch {
        // Ignore stop errors
      }
    }

    this.state.activePage = nextPage;
    const isMenu = nextPage === 'menu';

    const menuPage = this.container?.querySelector('#hiyari-menu-page');
    const subpageBar = this.container?.querySelector('#hiyari-subpage-bar');
    const subpageFooterBar = this.container?.querySelector('#hiyari-subpage-footer-bar');
    const growthSection = this.container?.querySelector('#hiyari-growth-section');
    const postSection = this.container?.querySelector('#hiyari-post-section');
    const feedSection = this.container?.querySelector('#hiyari-feed-section');
    const currentLabel = this.container?.querySelector('#hiyari-subpage-current');

    if (menuPage) menuPage.hidden = !isMenu;
    if (subpageBar) subpageBar.hidden = isMenu;
    if (subpageFooterBar) subpageFooterBar.hidden = isMenu;
    if (growthSection) growthSection.hidden = nextPage !== 'growth';
    if (postSection) postSection.hidden = nextPage !== 'post';
    if (feedSection) feedSection.hidden = nextPage !== 'feed';

    const pageLabels = {
      growth: '🌱 成長記録',
      post: '✏️ ひやり帖に投稿',
      feed: '🌸 体験談',
    };
    if (currentLabel) {
      currentLabel.textContent = pageLabels[nextPage] || '';
    }

    if (scroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  handleBack() {
    if (this.state.activePage !== 'menu') {
      this.showPage('menu');
      return true;
    }
    return false;
  }

  loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return { userPosts: [], empathizedIds: [] };
      const parsed = JSON.parse(raw);
      return {
        userPosts: Array.isArray(parsed?.userPosts) ? parsed.userPosts : [],
        empathizedIds: Array.isArray(parsed?.empathizedIds) ? parsed.empathizedIds : [],
      };
    } catch {
      return { userPosts: [], empathizedIds: [] };
    }
  }

  saveState() {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          userPosts: this.state.userPosts,
          empathizedIds: this.state.empathizedIds,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }

  refresh() {
    this.updateGrowthSection();
    this.updateKpis();
  }

  getAllPosts() {
    return this.state.userPosts.concat(INITIAL_POSTS);
  }

  computeGrowthMetrics() {
    const achievements = this.getAchievements() || {};
    const byCategory = {};
    CATEGORY_LIST.forEach((cat) => {
      byCategory[cat.id] = {
        points: 10, // warm community baseline
        userPosts: 0,
        empathyCount: 0,
        clearedEpisodes: 0,
      };
    });

    this.state.userPosts.forEach((post) => {
      const bucket = byCategory[post.category] || byCategory.other;
      bucket.points += 25;
      bucket.userPosts += 1;
    });

    const allPosts = this.getAllPosts();
    allPosts.forEach((post) => {
      if (this.state.empathizedIds.includes(post.id)) {
        const bucket = byCategory[post.category] || byCategory.other;
        bucket.points += 8;
        bucket.empathyCount += 1;
      }
    });

    CATEGORY_LIST.forEach((cat) => {
      cat.relatedEpisodes.forEach((epId) => {
        const ach = achievements[epId];
        if (ach && ach.cleared) {
          byCategory[cat.id].clearedEpisodes += 1;
          byCategory[cat.id].points += ach.perfect ? 30 : 20;
        }
      });
    });

    // Total user-earned points (excluding baseline) determines rank
    let earnedPoints = 0;
    let totalUserPosts = this.state.userPosts.length;
    let totalUserEmpathy = this.state.empathizedIds.length;
    let clearedCount = 0;

    Object.values(achievements).forEach((ach) => {
      if (ach && ach.cleared) {
        clearedCount += 1;
        earnedPoints += ach.perfect ? 30 : 20;
      }
    });
    earnedPoints += totalUserPosts * 25 + totalUserEmpathy * 8;

    let rank = GROWTH_RANKS[0];
    for (const r of GROWTH_RANKS) {
      if (earnedPoints >= r.min) rank = r;
    }

    const nextProgress = rank.next
      ? Math.min(100, Math.round(((earnedPoints - rank.min) / (rank.next - rank.min)) * 100))
      : 100;

    return {
      earnedPoints,
      totalUserPosts,
      totalUserEmpathy,
      clearedCount,
      rank,
      nextProgress,
      byCategory,
    };
  }

  render() {
    if (!this.container) return;
    this.container.innerHTML = '';
    this.container.className = 'app-view hiyari-view';

    const wrap = document.createElement('div');
    wrap.className = 'hiyari-shell';

    wrap.innerHTML = `
      <!-- 1. 安心バナー -->
      <section class="hiyari-reassurance" aria-label="安心のご案内">
        <p class="hiyari-reassurance-text">
          <strong>ボタンを押しまちがえても、スマートフォンが壊れることは絶対にありません。</strong>
          「ひやり」とした体験や小さな失敗こそ、あなたとみんなを守る大切な知恵になります。
        </p>
      </section>

      <!-- 2. メニューページ（ヒーロー + 3つのタイル + 大切なお約束） -->
      <div id="hiyari-menu-page" class="hiyari-menu-page">
        <section class="hiyari-hero-card" aria-labelledby="hiyari-page-title">
          <div class="hiyari-hero-copy">
            <span class="hiyari-kicker">🌸 みんなで育てる安心の広場</span>
            <h2 id="hiyari-page-title" class="hiyari-title">みんなのひやり帖</h2>
            <p class="hiyari-subhead">
              あなたの「ひやり」が、アプリとみんなの「免疫」を育てます。
            </p>
          </div>
          <div class="hiyari-hero-art">
            <img
              class="hiyari-hero-img"
              src="./images/hiyari/char_young_woman.jpg"
              alt="耳に手を当ててやさしく話を聞く若い女性のキャラクターイラスト"
            />
          </div>
        </section>

        <!-- 3つのタイル -->
        <section class="hiyari-tile-menu" aria-label="みんなのひやり帖メニュー">
          <div class="hiyari-tile-grid">
            <button type="button" class="hiyari-menu-tile is-growth" data-hiyari-page="growth">
              <img
                class="hiyari-menu-tile-img"
                src="./images/hiyari/tile_growth.jpg"
                alt="すくすく育つかわいい芽と花のイラスト"
              />
              <span class="hiyari-menu-tile-title">成長記録</span>
              <span class="hiyari-menu-tile-sub">免疫ランクを見る</span>
              <span class="hiyari-menu-tile-cta" aria-hidden="true">すすむ ▶</span>
            </button>

            <button type="button" class="hiyari-menu-tile is-post" data-hiyari-page="post">
              <img
                class="hiyari-menu-tile-img"
                src="./images/hiyari/tile_post.jpg"
                alt="お手紙を送るかわいい郵便ポストのイラスト"
              />
              <span class="hiyari-menu-tile-title">ひやり帖に投稿</span>
              <span class="hiyari-menu-tile-sub">匿名でかんたん投稿</span>
              <span class="hiyari-menu-tile-cta" aria-hidden="true">すすむ ▶</span>
            </button>

            <button type="button" class="hiyari-menu-tile is-feed" data-hiyari-page="feed">
              <img
                class="hiyari-menu-tile-img"
                src="./images/hiyari/tile_stories.jpg"
                alt="みんなの体験談を象徴するかわいい絵本と吹き出しのイラスト"
              />
              <span class="hiyari-menu-tile-title">体験談</span>
              <span class="hiyari-menu-tile-sub">みんなの声を読む</span>
              <span class="hiyari-menu-tile-cta" aria-hidden="true">すすむ ▶</span>
            </button>
          </div>
        </section>

        <!-- 大切なお約束 -->
        <section class="hiyari-card hiyari-promise-card" aria-labelledby="hiyari-promise-heading">
          <div class="hiyari-section-head">
            <div class="hiyari-head-main">
              <img
                class="hiyari-section-illust"
                src="./images/hiyari/icon_omamori.jpg"
                alt="まちのみんなを守るかわいいお守りのイラスト"
              />
              <div>
                <span class="hiyari-mini-label">🛡️ 大切なお約束</span>
                <h3 id="hiyari-promise-heading" class="hiyari-section-title">あなたの体験が「まちのお守り」になるまで</h3>
              </div>
            </div>
          </div>
          <div class="hiyari-promise-grid">
            <div class="hiyari-promise-item">
              <div class="hiyari-promise-icon" aria-hidden="true">🔒</div>
              <h4>① 個人情報はすべて外します</h4>
              <p>お名前・電話番号・住所・口座番号などは残らないよう自動で伏せ字にします。</p>
            </div>
            <div class="hiyari-promise-item">
              <div class="hiyari-promise-icon" aria-hidden="true">📝</div>
              <h4>② まちの「リアルな声」を整理</h4>
              <p>皆さまが感じた「迷い」や「引っかかりやすい言葉」を大切な知恵として整理します。</p>
            </div>
            <div class="hiyari-promise-item">
              <div class="hiyari-promise-icon" aria-hidden="true">📖</div>
              <h4>③ 新しい練習に生まれ変わる</h4>
              <p>集まった声をもとに「スマホのもしも帖」が育ち、次の誰かの被害を防ぎます。</p>
            </div>
          </div>

          <div class="hiyari-otasuke-banner">
            <div class="hiyari-otasuke-main">
              <img
                class="hiyari-otasuke-illust"
                src="./images/hiyari/char_guide_headset.jpg"
                alt="イヤホンマイクを付けたかわいくてやさしい女性のキャラクターイラスト"
              />
              <div class="hiyari-otasuke-bubble">
                <strong>🏮 今すぐ相談したいときは「お助け連絡帖」へ</strong>
                <p>「押してしまったかも…」「電話がかかってきた」という時は #9110 や 188 へすぐ相談できます。</p>
              </div>
            </div>
            <button type="button" id="hiyari-open-contacts-btn" class="hiyari-submit-btn hiyari-otasuke-btn">
              <span>☎️ お助け連絡帖をひらく</span>
            </button>
          </div>
        </section>
      </div>

      <!-- サブページ用ナビゲーションバー -->
      <div id="hiyari-subpage-bar" class="hiyari-subpage-bar" hidden>
        <button type="button" class="hiyari-back-menu-btn" data-hiyari-back>
          ← みんなのひやり帖メニューへ戻る
        </button>
        <span id="hiyari-subpage-current" class="hiyari-subpage-current"></span>
      </div>

      <!-- 3. 成長＆免疫ガーデン -->
      <section id="hiyari-growth-section" class="hiyari-card hiyari-growth-card" aria-labelledby="hiyari-growth-heading" hidden>
        <div class="hiyari-section-head">
          <div class="hiyari-head-main">
            <img
              class="hiyari-section-illust"
              src="./images/hiyari/tile_growth.jpg"
              alt="すくすく育つかわいい芽と花のイラスト"
            />
            <div>
              <span class="hiyari-mini-label">🌱 あなたとアプリの成長きろく</span>
              <h3 id="hiyari-growth-heading" class="hiyari-section-title">ひやり免疫・成長ガーデン</h3>
            </div>
          </div>
          <span id="hiyari-rank-pill" class="hiyari-rank-pill">Lv.1</span>
        </div>

        <div id="hiyari-growth-body"></div>

        <!-- 3ステップ図解サイクル -->
        <div class="hiyari-cycle-strip" aria-label="成長のしくみ">
          <div class="hiyari-cycle-item">
            <div class="hiyari-cycle-svg" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
                <circle cx="32" cy="32" r="28" fill="#FFF1E6"/>
                <rect x="17" y="20" width="30" height="24" rx="7" fill="#FFFFFF" stroke="#D96B43" stroke-width="2.5"/>
                <path d="M20 25L32 34L44 25" stroke="#D96B43" stroke-width="2.5" stroke-linecap="round"/>
              </svg>
            </div>
            <strong>1. ひやりを投稿</strong>
            <span>体験をそっと預ける</span>
          </div>
          <div class="hiyari-cycle-arrow" aria-hidden="true">➜</div>
          <div class="hiyari-cycle-item">
            <div class="hiyari-cycle-svg" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
                <circle cx="32" cy="32" r="28" fill="#EEF7EE"/>
                <path d="M32 46V28" stroke="#4D8B55" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M32 34C24 27 17 29 18 35C23 40 29 38 32 34Z" fill="#7AC174"/>
                <path d="M32 30C40 23 47 25 46 31C41 36 35 34 32 30Z" fill="#5EA859"/>
              </svg>
            </div>
            <strong>2. 知恵が育つ</strong>
            <span>みんなのお守りが増える</span>
          </div>
          <div class="hiyari-cycle-arrow" aria-hidden="true">➜</div>
          <div class="hiyari-cycle-item">
            <div class="hiyari-cycle-svg" aria-hidden="true">
              <svg viewBox="0 0 64 64" width="48" height="48" fill="none">
                <circle cx="32" cy="32" r="28" fill="#FFF8E1"/>
                <path d="M32 14L46 20V30C46 39 40 46 32 49C24 46 18 39 18 30V20L32 14Z" fill="#FEF08A" stroke="#D97706" stroke-width="2.5"/>
                <path d="M26 31L30 35L39 26" stroke="#B45309" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <strong>3. 免疫がつく！</strong>
            <span>いろんな場面に強くなる</span>
          </div>
        </div>
      </section>

      <!-- 5. かんたん3ステップ投稿フォーム -->
      <section id="hiyari-post-section" class="hiyari-card hiyari-form-card" aria-labelledby="hiyari-post-heading" hidden>
        <div class="hiyari-section-head">
          <div class="hiyari-head-main">
            <img
              class="hiyari-section-illust"
              src="./images/hiyari/tile_post.jpg"
              alt="お手紙を送るかわいい郵便ポストのイラスト"
            />
            <div>
              <span class="hiyari-mini-label">✏️ 匿名でかんたん投稿</span>
              <h3 id="hiyari-post-heading" class="hiyari-section-title">ひやり帖に送る（3ステップ）</h3>
            </div>
          </div>
          <span class="hiyari-note-pill">※お名前・住所は書きません</span>
        </div>

        <p class="hiyari-post-intro">
          文字をたくさん打たなくても、選ぶボタンや声でかんたんに投稿できます。お名前や電話番号は自動で隠すので、どうぞ安心してお話しください。
        </p>

        <form id="hiyari-form" novalidate>
          <!-- Step 1 -->
          <div class="hiyari-step-block">
            <h4 class="hiyari-step-heading">
              <span class="hiyari-step-num">1</span>
              <span>どんな出来事がありましたか？（1つ押してください）</span>
            </h4>
            <p class="hiyari-step-help">当てはまるものを1つタップするだけでも大丈夫です。</p>
            <div id="hiyari-category-grid" class="hiyari-category-grid" role="group" aria-label="出来事の種類"></div>
          </div>

          <!-- Step 2 -->
          <div class="hiyari-step-block">
            <h4 class="hiyari-step-heading">
              <span class="hiyari-step-num">2</span>
              <span>その時どう感じましたか？どうしましたか？（いくつでも）</span>
            </h4>
            <p class="hiyari-step-help">お気持ちをボタンから選んでみてください。</p>
            <div id="hiyari-feeling-group" class="hiyari-chip-group" role="group" aria-label="気持ちや行動"></div>
          </div>

          <!-- Step 3 -->
          <div class="hiyari-step-block">
            <h4 class="hiyari-step-heading">
              <span class="hiyari-step-num">3</span>
              <span>くわしいお話を少しだけ（声での入力もできます）</span>
            </h4>
            <p class="hiyari-step-help">文字を打つのが大変なときは、マイクボタンや下の「かんたん文例」をお使いください。</p>

            <div class="hiyari-voice-panel">
              <div class="hiyari-voice-buttons">
                <button type="button" id="hiyari-voice-btn" class="hiyari-voice-btn">
                  <span aria-hidden="true">🎤</span>
                  <span id="hiyari-voice-btn-text">声で話す（音声入力）</span>
                </button>
                <button type="button" id="hiyari-voice-demo-btn" class="hiyari-btn-soft">
                  <span>✨ 例文デモを入れる</span>
                </button>
              </div>
              <div id="hiyari-voice-status" class="hiyari-voice-status" aria-live="polite">
                押すと、お話しされた言葉が下の枠に文字で入ります。
              </div>
            </div>

            <div id="hiyari-snippet-row" class="hiyari-snippet-row" aria-label="ひとこと文例"></div>

            <div class="hiyari-field-group">
              <label for="hiyari-story-input" class="hiyari-field-label">体験した内容（短くても大丈夫です）</label>
              <textarea
                id="hiyari-story-input"
                class="hiyari-textarea"
                placeholder="例：宅配の不在通知が届きましたが、家族に聞いて偽物だとわかりました。"
              ></textarea>
            </div>

            <div class="hiyari-meta-row">
              <div class="hiyari-field-group">
                <label for="hiyari-age-select" class="hiyari-field-label">年代・立場（おおよその目安）</label>
                <select id="hiyari-age-select" class="hiyari-select">
                  <option value="70代">70代</option>
                  <option value="60代">60代</option>
                  <option value="80代以上">80代以上</option>
                  <option value="50代">50代</option>
                  <option value="ご家族・支援者">ご家族・地域サポーター</option>
                </select>
              </div>
              <div class="hiyari-field-group">
                <label for="hiyari-nickname-select" class="hiyari-field-label">まちのお名前（匿名リストから選択）</label>
                <select id="hiyari-nickname-select" class="hiyari-select">
                  <option value="陽だまりさん">陽だまりさん（匿名）</option>
                  <option value="お散歩好きさん">お散歩好きさん（匿名）</option>
                  <option value="お茶飲みさん">お茶飲みさん（匿名）</option>
                  <option value="家庭菜園さん">家庭菜園さん（匿名）</option>
                  <option value="まちの見守りさん">まちの見守りさん（匿名）</option>
                </select>
              </div>
            </div>

            <div class="hiyari-privacy-box">
              <div class="hiyari-privacy-title">🔒 個人情報おまもりチェック（自動伏せ字）</div>
              <p class="hiyari-privacy-desc">
                電話番号や長い数字・住所が含まれても、投稿時に自動でかくします。お名前は書かないようお願いいたします。
              </p>
              <div id="hiyari-masked-preview" class="hiyari-masked-preview" aria-live="polite">
                ここに投稿前の安心チェック結果が表示されます。
              </div>
            </div>
          </div>

          <div id="hiyari-form-error" class="hiyari-form-error" role="alert" hidden></div>

          <div class="hiyari-submit-row">
            <button type="button" id="hiyari-reset-btn" class="hiyari-btn-soft">
              <span>↺ 入力をやりなおす</span>
            </button>
            <button type="submit" class="hiyari-submit-btn">
              <span>📮 ひやり帖に送る（匿名）</span>
            </button>
          </div>
        </form>

        <!-- 投稿後お祝い＆免疫アップパネル -->
        <div id="hiyari-praise-panel" class="hiyari-praise-panel" tabindex="-1" hidden aria-live="polite">
          <div class="hiyari-praise-head">
            <div class="hiyari-praise-svg" aria-hidden="true">
              <svg viewBox="0 0 80 80" width="68" height="68" fill="none">
                <circle cx="40" cy="40" r="36" fill="#FEF08A" stroke="#D97706" stroke-width="2.5"/>
                <circle cx="40" cy="40" r="22" fill="#FFFFFF"/>
                <path d="M31 40L37 46L50 33" stroke="#15803D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <div>
              <span class="hiyari-praise-badge">🌸 花丸・免疫＋25pt アップ！</span>
              <h4 class="hiyari-praise-title">教えてくれて、ありがとうございます！</h4>
            </div>
          </div>
          <p id="hiyari-praise-message" class="hiyari-praise-msg"></p>
          <div id="hiyari-sprout-note" class="hiyari-sprout-note"></div>
          <div class="hiyari-praise-actions">
            <button type="button" id="hiyari-praise-story-btn" class="hiyari-btn-warm">
              <span>📖 関連ストーリーで練習する</span>
            </button>
            <button type="button" id="hiyari-praise-chie-btn" class="hiyari-btn-soft">
              <span>📚 知恵袋で対策を読む</span>
            </button>
            <button type="button" id="hiyari-praise-feed-btn" class="hiyari-btn-soft">
              <span>🌸 みんなの投稿を見る</span>
            </button>
            <button type="button" id="hiyari-praise-another-btn" class="hiyari-btn-soft">
              <span>✏️ もう1件書いてみる</span>
            </button>
          </div>
        </div>
      </section>

      <!-- 6. みんなのひやり帖（フィード） -->
      <section id="hiyari-feed-section" class="hiyari-card" aria-labelledby="hiyari-feed-heading" hidden>
        <div class="hiyari-section-head">
          <div class="hiyari-head-main">
            <img
              class="hiyari-section-illust"
              src="./images/hiyari/tile_stories.jpg"
              alt="みんなの体験談を象徴するかわいい絵本と吹き出しのイラスト"
            />
            <div>
              <span class="hiyari-mini-label">🤝 ひとりじゃない安心のひろば</span>
              <h3 id="hiyari-feed-heading" class="hiyari-section-title">みんなから届いたひやり帖</h3>
            </div>
          </div>
          <span class="hiyari-note-pill">「私もあった！」で応援できます</span>
        </div>

        <div id="hiyari-kpi-grid" class="hiyari-kpi-grid"></div>
        <div id="hiyari-filter-bar" class="hiyari-filter-bar" role="group" aria-label="体験の種類で絞り込む"></div>
        <div id="hiyari-feed-grid" class="hiyari-feed-grid"></div>
      </section>

      <!-- サブページ下部戻るバー -->
      <div id="hiyari-subpage-footer-bar" class="hiyari-subpage-footer-bar" hidden>
        <button type="button" class="hiyari-back-menu-btn" data-hiyari-back>
          ← みんなのひやり帖メニューへ戻る
        </button>
      </div>
    `;

    this.container.appendChild(wrap);
    this.renderCategoryButtons();
    this.renderFeelingChips();
    this.renderQuickSnippets();
    this.renderFilterBar();
    this.bindEvents();
    this.updateGrowthSection();
    this.updateKpis();
    this.renderFeed();
    this.updatePrivacyPreview();
    this.showPage(this.state.activePage, { scroll: false });
  }

  renderCategoryButtons() {
    const grid = this.container.querySelector('#hiyari-category-grid');
    if (!grid) return;
    grid.innerHTML = '';

    CATEGORY_LIST.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiyari-choice-card';
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', String(this.state.selectedCategory === cat.id));
      btn.innerHTML = `
        <span class="hiyari-choice-top">
          <span aria-hidden="true">${cat.icon}</span>
          <span>${escapeHtml(cat.label)}</span>
        </span>
        <span class="hiyari-choice-sub">${escapeHtml(cat.sub)}</span>
      `;
      btn.addEventListener('click', () => {
        this.state.selectedCategory = cat.id;
        this.renderCategoryButtons();
      });
      grid.appendChild(btn);
    });
  }

  renderFeelingChips() {
    const group = this.container.querySelector('#hiyari-feeling-group');
    if (!group) return;
    group.innerHTML = '';

    FEELING_OPTIONS.forEach((opt) => {
      const pressed = this.state.selectedTags.includes(opt.tag);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiyari-feeling-chip';
      btn.textContent = opt.label;
      btn.setAttribute('aria-pressed', String(pressed));
      btn.addEventListener('click', () => {
        const idx = this.state.selectedTags.indexOf(opt.tag);
        if (idx >= 0) {
          this.state.selectedTags.splice(idx, 1);
        } else {
          this.state.selectedTags.push(opt.tag);
        }
        this.renderFeelingChips();
      });
      group.appendChild(btn);
    });
  }

  renderQuickSnippets() {
    const row = this.container.querySelector('#hiyari-snippet-row');
    if (!row) return;
    row.innerHTML = '<span class="hiyari-snippet-label">かんたん文例：</span>';

    QUICK_SNIPPETS.forEach((snip) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiyari-snippet-btn';
      btn.textContent = snip.label;
      btn.addEventListener('click', () => {
        const textarea = this.container.querySelector('#hiyari-story-input');
        if (!textarea) return;
        const current = textarea.value.trim();
        textarea.value = current ? `${current}\n${snip.text}` : snip.text;
        this.updatePrivacyPreview();
        textarea.focus();
      });
      row.appendChild(btn);
    });
  }

  renderFilterBar() {
    const bar = this.container.querySelector('#hiyari-filter-bar');
    if (!bar) return;
    bar.innerHTML = '';

    const filters = [
      { id: 'all', label: '🌸 すべて表示' },
      { id: 'phone', label: '📞 変な電話' },
      { id: 'sms', label: '✉️ SMS・メール' },
      { id: 'popup', label: '⚠️ 警告・広告' },
      { id: 'sns', label: '💬 SNSの誘い' },
    ];

    filters.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hiyari-filter-btn';
      btn.textContent = f.label;
      btn.setAttribute('aria-pressed', String(this.state.currentFilter === f.id));
      btn.addEventListener('click', () => {
        this.state.currentFilter = f.id;
        this.renderFilterBar();
        this.renderFeed();
      });
      bar.appendChild(btn);
    });
  }

  bindEvents() {
    this.container.querySelectorAll('[data-hiyari-page]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetPage = btn.getAttribute('data-hiyari-page');
        if (targetPage) this.showPage(targetPage);
      });
    });

    this.container.querySelectorAll('[data-hiyari-back]').forEach((btn) => {
      btn.addEventListener('click', () => this.showPage('menu'));
    });

    const textarea = this.container.querySelector('#hiyari-story-input');
    textarea?.addEventListener('input', () => this.updatePrivacyPreview());

    const voiceBtn = this.container.querySelector('#hiyari-voice-btn');
    voiceBtn?.addEventListener('click', () => this.handleVoiceInput());

    const demoBtn = this.container.querySelector('#hiyari-voice-demo-btn');
    demoBtn?.addEventListener('click', () => this.insertVoiceDemoSample());

    const resetBtn = this.container.querySelector('#hiyari-reset-btn');
    resetBtn?.addEventListener('click', () => this.resetForm());

    const form = this.container.querySelector('#hiyari-form');
    form?.addEventListener('submit', (e) => this.handleSubmit(e));

    this.container.querySelector('#hiyari-praise-story-btn')?.addEventListener('click', () => {
      const cat = CATEGORY_MAP[this.state.lastSubmittedPost?.category || 'phone'] || CATEGORY_LIST[0];
      this.onOpenEpisode?.(cat.episodeId);
    });

    this.container.querySelector('#hiyari-praise-chie-btn')?.addEventListener('click', () => {
      const cat = CATEGORY_MAP[this.state.lastSubmittedPost?.category || 'phone'] || CATEGORY_LIST[0];
      this.onOpenDb?.(cat.episodeId);
    });

    this.container.querySelector('#hiyari-praise-feed-btn')?.addEventListener('click', () => {
      this.showPage('feed');
    });

    this.container.querySelector('#hiyari-praise-another-btn')?.addEventListener('click', () => {
      const panel = this.container.querySelector('#hiyari-praise-panel');
      if (panel) panel.hidden = true;
      this.container.querySelector('#hiyari-post-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    this.container.querySelector('#hiyari-open-contacts-btn')?.addEventListener('click', () => {
      this.onOpenContacts?.();
    });
  }

  handleVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const status = this.container.querySelector('#hiyari-voice-status');
    const btn = this.container.querySelector('#hiyari-voice-btn');
    const btnText = this.container.querySelector('#hiyari-voice-btn-text');
    const textarea = this.container.querySelector('#hiyari-story-input');

    if (!SpeechRecognition) {
      this.insertVoiceDemoSample();
      return;
    }

    if (this.state.isListening && this.state.recognition) {
      this.state.recognition.stop();
      return;
    }

    try {
      const rec = new SpeechRecognition();
      rec.lang = 'ja-JP';
      rec.interimResults = false;
      this.state.recognition = rec;
      this.state.isListening = true;

      btn?.classList.add('is-listening');
      if (btnText) btnText.textContent = '聞いています…（もう一度押すと停止）';
      if (status) status.textContent = 'ゆっくりお話しください…';

      rec.onresult = (event) => {
        const transcript = Array.from(event.results)
          .map((r) => r[0]?.transcript || '')
          .join('');
        if (textarea && transcript) {
          const cur = textarea.value.trim();
          textarea.value = cur ? `${cur}\n${transcript}` : transcript;
          this.updatePrivacyPreview();
        }
        if (status) status.textContent = '✅ 声の文字おこしが完了しました！下の枠をご確認ください。';
      };

      rec.onerror = () => {
        if (status) status.textContent = 'マイクが使えないため、右の「例文デモを入れる」もご利用いただけます。';
      };

      rec.onend = () => {
        this.state.isListening = false;
        btn?.classList.remove('is-listening');
        if (btnText) btnText.textContent = '声で話す（音声入力）';
      };

      rec.start();
    } catch {
      this.insertVoiceDemoSample();
    }
  }

  insertVoiceDemoSample() {
    const textarea = this.container.querySelector('#hiyari-story-input');
    const status = this.container.querySelector('#hiyari-voice-status');
    if (!textarea) return;

    const sample = VOICE_DEMO_SAMPLES[this.state.voiceDemoIndex % VOICE_DEMO_SAMPLES.length];
    this.state.voiceDemoIndex += 1;
    textarea.value = sample.text;
    this.state.selectedCategory = sample.category;
    this.renderCategoryButtons();
    this.updatePrivacyPreview();

    if (status) {
      status.textContent = '✅ お話しデモの文字が入りました！内容をご確認のうえ送信できます。';
    }
  }

  updatePrivacyPreview() {
    const textarea = this.container.querySelector('#hiyari-story-input');
    const preview = this.container.querySelector('#hiyari-masked-preview');
    if (!textarea || !preview) return;

    const raw = textarea.value.trim();
    if (!raw) {
      preview.textContent = 'ここに投稿前の安心チェック結果が表示されます。';
      return;
    }

    const res = maskPersonalInfo(raw);
    if (res.foundCount > 0) {
      preview.innerHTML = `<strong class="hiyari-warn-text">🔒 個人情報の候補を ${res.foundCount} か所かくしました：</strong><br>${escapeHtml(res.masked)}`;
    } else {
      preview.innerHTML = `<strong class="hiyari-ok-text">✅ 安心チェックOK：</strong> そのまま匿名で送れます。`;
    }
  }

  resetForm() {
    const textarea = this.container.querySelector('#hiyari-story-input');
    const err = this.container.querySelector('#hiyari-form-error');
    const status = this.container.querySelector('#hiyari-voice-status');
    if (textarea) textarea.value = '';
    if (err) {
      err.textContent = '';
      err.hidden = true;
    }
    if (status) status.textContent = '押すと、お話しされた言葉が下の枠に文字で入ります。';
    this.updatePrivacyPreview();
  }

  handleSubmit(event) {
    event.preventDefault();
    const textarea = this.container.querySelector('#hiyari-story-input');
    const ageSel = this.container.querySelector('#hiyari-age-select');
    const nickSel = this.container.querySelector('#hiyari-nickname-select');
    const errBox = this.container.querySelector('#hiyari-form-error');
    const praisePanel = this.container.querySelector('#hiyari-praise-panel');
    if (!textarea || !ageSel || !nickSel || !errBox || !praisePanel) return;

    const rawText = textarea.value.trim();
    if (!rawText && this.state.selectedTags.length === 0) {
      errBox.textContent = '気持ちボタンを1つ選ぶか、体験を少しだけ入力してくださいね（短くても大丈夫です）。';
      errBox.hidden = false;
      return;
    }
    errBox.hidden = true;

    const cat = CATEGORY_MAP[this.state.selectedCategory] || CATEGORY_LIST[0];
    const masked = maskPersonalInfo(rawText || `「${cat.label}」のひやり体験がありました。（選択ボタンで投稿）`);

    const newPost = {
      id: `user-${Date.now()}`,
      category: cat.id,
      authorLabel: `${nickSel.value}（${ageSel.value}）`,
      dateLabel: 'あなたの投稿',
      isUser: true,
      text: masked.masked,
      tags: this.state.selectedTags.length > 0 ? this.state.selectedTags.slice() : ['勇気を出して投稿'],
      reply: 'お話ししてくださり本当にありがとうございます！迷いや驚きを言葉にできた時点で百点満点です。この知恵はみんなを守るお守りになります。',
      empathyCount: 1,
      episodeId: cat.episodeId,
    };

    this.state.userPosts.unshift(newPost);
    if (!this.state.empathizedIds.includes(newPost.id)) {
      this.state.empathizedIds.push(newPost.id);
    }
    this.state.lastSubmittedPost = newPost;
    this.saveState();

    this.updateGrowthSection();
    this.updateKpis();
    this.renderFeed();

    const praiseMsg = this.container.querySelector('#hiyari-praise-message');
    const sproutNote = this.container.querySelector('#hiyari-sprout-note');
    if (praiseMsg) {
      praiseMsg.textContent =
        '驚いたり迷ったりしたお気持ちを、恥ずかしがらずに言葉にしてくださった素晴らしい一歩です。あなたの投稿で「スマホのもしも帖」とあなたの免疫がぐんと育ちました！';
    }
    if (sproutNote) {
      sproutNote.innerHTML = `<strong>🌱 あなたの投稿から育ったお守り：</strong> ${escapeHtml(cat.sproutTip)}`;
    }

    praisePanel.hidden = false;
    praisePanel.focus();
    textarea.value = '';
    this.updatePrivacyPreview();
  }

  toggleEmpathy(postId) {
    const idx = this.state.empathizedIds.indexOf(postId);
    if (idx >= 0) {
      this.state.empathizedIds.splice(idx, 1);
    } else {
      this.state.empathizedIds.push(postId);
    }
    this.saveState();
    this.updateGrowthSection();
    this.updateKpis();
    this.renderFeed();
  }

  updateGrowthSection() {
    const body = this.container.querySelector('#hiyari-growth-body');
    const rankPill = this.container.querySelector('#hiyari-rank-pill');
    if (!body) return;

    const m = this.computeGrowthMetrics();
    if (rankPill) {
      rankPill.textContent = `${m.rank.badge}・免疫 ${m.earnedPoints}pt`;
    }

    const nextHint = m.rank.next
      ? `次のランクまであと <strong>${m.rank.next - m.earnedPoints}pt</strong>`
      : '最高ランク達成！これからもみんなの知恵を育てましょう';

    const metersHtml = CATEGORY_LIST.map((cat) => {
      const stats = m.byCategory[cat.id];
      const pct = Math.min(100, stats.points);
      return `
        <div class="hiyari-meter-row">
          <div class="hiyari-meter-head">
            <span class="hiyari-meter-name">${cat.icon} ${escapeHtml(cat.shortLabel)}の免疫</span>
            <span class="hiyari-meter-pct">${pct}%</span>
          </div>
          <div class="hiyari-meter-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(cat.shortLabel)}の免疫 ${pct}%">
            <div class="hiyari-meter-fill" style="width: ${pct}%;"></div>
          </div>
          <div class="hiyari-meter-foot">
            <span>投稿 ${stats.userPosts}件・共感 ${stats.empathyCount}回・物語 ${stats.clearedEpisodes}話</span>
            <button type="button" class="hiyari-mini-practice-btn" data-practice-ep="${cat.episodeId}">
              ▶ 第${cat.episodeId}話で練習
            </button>
          </div>
        </div>
      `;
    }).join('');

    body.innerHTML = `
      <div class="hiyari-rank-hero">
        <div class="hiyari-rank-svg">${getRankSvg(m.rank.level)}</div>
        <div class="hiyari-rank-info">
          <div class="hiyari-rank-title">${escapeHtml(m.rank.title)}</div>
          <p class="hiyari-rank-desc">${escapeHtml(m.rank.message)}</p>
          <div class="hiyari-rank-progress-wrap">
            <div class="hiyari-rank-progress-track">
              <div class="hiyari-rank-progress-fill" style="width: ${m.nextProgress}%;"></div>
            </div>
            <div class="hiyari-rank-progress-text">${nextHint}</div>
          </div>
        </div>
      </div>

      <div class="hiyari-meters-grid">
        ${metersHtml}
      </div>
    `;

    body.querySelectorAll('[data-practice-ep]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const epId = btn.getAttribute('data-practice-ep');
        if (epId) this.onOpenEpisode?.(epId);
      });
    });
  }

  updateKpis() {
    const grid = this.container.querySelector('#hiyari-kpi-grid');
    if (!grid) return;

    const allPosts = this.getAllPosts();
    const m = this.computeGrowthMetrics();

    let totalEmpathy = 0;
    allPosts.forEach((p) => {
      const isEmp = this.state.empathizedIds.includes(p.id);
      totalEmpathy += p.isUser
        ? isEmp
          ? p.empathyCount
          : Math.max(0, p.empathyCount - 1)
        : isEmp
          ? p.empathyCount + 1
          : p.empathyCount;
    });

    grid.innerHTML = `
      <div class="hiyari-kpi-card">
        <span class="hiyari-kpi-icon" aria-hidden="true">📮</span>
        <span class="hiyari-kpi-label">これまでに届いた体験</span>
        <strong class="hiyari-kpi-value">${allPosts.length} 件</strong>
        <span class="hiyari-kpi-note">まちのみんなの知恵のたから</span>
      </div>
      <div class="hiyari-kpi-card">
        <span class="hiyari-kpi-icon" aria-hidden="true">🤝</span>
        <span class="hiyari-kpi-label">「私もあった！」共感の数</span>
        <strong class="hiyari-kpi-value">${totalEmpathy} 回</strong>
        <span class="hiyari-kpi-note">ひとりじゃない安心のしるし</span>
      </div>
      <div class="hiyari-kpi-card">
        <span class="hiyari-kpi-icon" aria-hidden="true">🛡️</span>
        <span class="hiyari-kpi-label">育った免疫ポイント</span>
        <strong class="hiyari-kpi-value">${m.earnedPoints} pt</strong>
        <span class="hiyari-kpi-note">投稿・共感・体験でぐんぐん成長</span>
      </div>
    `;
  }

  renderFeed() {
    const grid = this.container.querySelector('#hiyari-feed-grid');
    if (!grid) return;

    const allPosts = this.getAllPosts();
    const filtered =
      this.state.currentFilter === 'all'
        ? allPosts
        : allPosts.filter((p) => p.category === this.state.currentFilter);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="hiyari-empty-card">
          <strong>この種類の投稿はまだありません。</strong>
          <p>「すべて表示」に戻すか、「ひやり帖に投稿」から最初の体験を送ってみませんか？</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = '';
    filtered.forEach((post) => {
      const cat = CATEGORY_MAP[post.category] || CATEGORY_LIST[4];
      const isEmpathized = this.state.empathizedIds.includes(post.id);
      const displayCount = post.isUser
        ? isEmpathized
          ? post.empathyCount
          : Math.max(0, post.empathyCount - 1)
        : isEmpathized
          ? post.empathyCount + 1
          : post.empathyCount;

      const card = document.createElement('article');
      card.className = `hiyari-post-card ${post.isUser ? 'is-user-post' : ''}`;

      const tagsHtml = (post.tags || [])
        .map((t) => `<span class="hiyari-mini-tag">${escapeHtml(t)}</span>`)
        .join('');

      card.innerHTML = `
        <div>
          <div class="hiyari-post-top">
            <span class="hiyari-post-cat">${cat.icon} ${escapeHtml(cat.shortLabel)}</span>
            ${
              post.isUser
                ? '<span class="hiyari-post-user-badge">あなたの投稿</span>'
                : `<span class="hiyari-post-date">${escapeHtml(post.dateLabel)}</span>`
            }
          </div>
          <div class="hiyari-post-author">${escapeHtml(post.authorLabel)}</div>
        </div>

        <p class="hiyari-post-body">${escapeHtml(post.text)}</p>

        <div class="hiyari-post-tags">${tagsHtml}</div>

        <div class="hiyari-reply-wrap">
          <div class="hiyari-reply-label">
            <img
              class="hiyari-guide-avatar"
              src="./images/hiyari/char_guide_headset.jpg"
              alt="もしも帖案内人"
            />
            <span class="hiyari-reply-speaker">もしも帖案内人より</span>
          </div>
          <div class="hiyari-reply-bubble">
            <p class="hiyari-reply-text">${escapeHtml(post.reply)}</p>
          </div>
        </div>

        <div class="hiyari-post-actions">
          <button
            type="button"
            class="hiyari-empathy-btn"
            aria-pressed="${isEmpathized ? 'true' : 'false'}"
          >
            <span>${isEmpathized ? '🤝 共感しました！（私もあった）' : '🤝 私もあった！（共感する）'}</span>
            <span>（${displayCount}）</span>
          </button>
          <div class="hiyari-related-row">
            <button type="button" class="hiyari-guide-btn" data-action="story">
              <span>📖 第${escapeHtml(post.episodeId)}話を体験</span>
            </button>
            <button type="button" class="hiyari-guide-btn" data-action="chie">
              <span>📚 知恵袋を見る</span>
            </button>
          </div>
        </div>
      `;

      card.querySelector('.hiyari-empathy-btn')?.addEventListener('click', () => {
        this.toggleEmpathy(post.id);
      });
      card.querySelector('[data-action="story"]')?.addEventListener('click', () => {
        this.onOpenEpisode?.(post.episodeId);
      });
      card.querySelector('[data-action="chie"]')?.addEventListener('click', () => {
        this.onOpenDb?.(post.episodeId);
      });

      grid.appendChild(card);
    });
  }
}
