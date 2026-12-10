/**
 * 詐欺対策・トラブル対応 連絡先リスト View（江戸調・お助け連絡帖）
 * 電話番号ボタンをタップすると確認ダイアログを開き、確認後に <a href="tel:..."> で発信する。
 */

const CATEGORIES = [
  { key: 'police', label: '🚨 緊急・警察', volume: '壱の巻', title: '緊急・警察への相談' },
  { key: 'money', label: '💰 契約・お金・投資', volume: '弐の巻', title: '契約・お金・投資・返金の相談' },
  { key: 'phone', label: '📱 迷惑電話・スマホ・カード', volume: '参の巻', title: '迷惑電話・スマホ警告・カード対策' },
];

const CONTACTS = [
  {
    category: 'police',
    icon: '🚓',
    name: '緊急通報（警察）',
    desc: '犯人が近くにいる、お金を振り込んだ直後など、即時対応が必要な場合。',
    urgent: true,
    phones: [{ label: '110', href: 'tel:110', sub: 'いますぐ' }],
  },
  {
    category: 'police',
    icon: '👮',
    name: '警察相談専用電話',
    desc: '緊急ではないが「詐欺かもしれない」と不審に思った段階での事前相談。',
    phones: [
      { label: '＃9110', href: 'tel:%239110', sub: '電話をかける' },
      { label: '03-3501-0110', href: 'tel:0335010110', sub: '一部IP電話等（警視庁窓口）', secondary: true },
    ],
    note: '※一部IP電話等からは各都道府県警の窓口（例：警視庁 03-3501-0110）へ。スマホで「＃」が入らない場合は電話画面で「#9110」と入力してください。',
  },
  {
    category: 'money',
    icon: '🏮',
    name: '消費者ホットライン',
    desc: '架空請求、悪質商法、怪しい副業・投資話などの契約・金銭トラブル全般の相談（最寄りの消費生活センターへ案内）。',
    phones: [{ label: '188', href: 'tel:188', sub: '電話をかける' }],
  },
  {
    category: 'money',
    icon: '📞',
    name: '国民生活センター 平日バックアップ相談',
    desc: '188 が話し中でつながらない場合の補完窓口。',
    phones: [{ label: '03-3446-1623', href: 'tel:0334461623', sub: '電話をかける' }],
  },
  {
    category: 'money',
    icon: '🌐',
    name: '海外ショッピングトラブル・越境消費者センター（CCJ）',
    desc: '海外のネット通販・ショッピングサイトでのトラブル（商品が届かない、偽物が届いた、解約できない等）の相談窓口です。',
    links: [
      { label: '相談受付フォーム（公式サイト）', href: 'https://www.ccj.kokusen.go.jp/' },
    ],
    phones: [
      { label: '188（消費者ホットライン）', href: 'tel:188', sub: '電話相談の場合は消費者ホットラインへ', secondary: true },
    ],
    note: '※越境消費者センター（CCJ）へのご相談は、公式サイトの「相談受付フォーム」からの申し込み、およびメールでのやり取りとなります。電話で相談したい場合は「消費者ホットライン：188」をご利用ください。',
  },
  {
    category: 'money',
    icon: '💴',
    name: '金融庁 金融サービス利用者相談室',
    desc: '未公開株・FX・暗号資産などの投資詐欺、無登録業者やヤミ金に関する相談・情報提供。',
    phones: [
      { label: '0570-016811', href: 'tel:0570016811', sub: '電話をかける' },
      { label: '03-5251-6811', href: 'tel:0352516811', sub: 'IP電話からはこちら', secondary: true },
    ],
  },
  {
    category: 'money',
    icon: '⚖️',
    name: '法テラス（日本司法支援センター）',
    desc: '被害後の返金請求、契約取り消し、弁護士・司法書士への相談窓口案内。',
    phones: [
      { label: '0570-078374', href: 'tel:0570078374', sub: '電話をかける' },
      { label: '03-6745-5600', href: 'tel:0367455600', sub: 'IP電話からはこちら', secondary: true },
    ],
  },
  {
    category: 'money',
    icon: '🏦',
    name: '全国銀行協会相談室',
    extra: true,
    desc: '犯人の口座へ振り込んでしまった場合の「振り込め詐欺救済法」の手続き案内や、銀行取引に関する相談窓口。（※振込直後はまず 110番 と振込先の銀行へ！）',
    phones: [
      { label: '0570-017109', href: 'tel:0570017109', sub: '電話をかける' },
      { label: '03-5252-3772', href: 'tel:0352523772', sub: '一般回線・IP電話からはこちら', secondary: true },
    ],
  },
  {
    category: 'phone',
    icon: '📱',
    name: '総務省 電気通信消費者相談センター',
    desc: '迷惑電話や不審なSMSのブロック方法など、通信サービスに関する相談。',
    phones: [{ label: '03-5253-5900', href: 'tel:0352535900', sub: '電話をかける' }],
  },
  {
    category: 'phone',
    icon: '🌏',
    name: '国際電話不取扱受付センター',
    desc: '固定電話（ひかり電話含む）における国際電話の発着信を一括で休止する手続き窓口。',
    phones: [{ label: '0120-210-364', href: 'tel:0120210364', sub: '電話をかける（無料）' }],
  },
  {
    category: 'phone',
    icon: '💻',
    name: 'IPA 情報セキュリティ安心相談窓口',
    extra: true,
    desc: '「ウイルスに感染しました」と音が鳴る偽警告（サポート詐欺）、遠隔操作、不正アクセス、不審なSMS・メールなどの技術的な相談窓口。',
    phones: [{ label: '03-5978-7509', href: 'tel:0359787509', sub: '電話をかける' }],
  },
  {
    category: 'phone',
    icon: '💳',
    name: '日本クレジット協会 消費者相談室',
    extra: true,
    desc: '偽サイトでカード番号を入力してしまった、身に覚えのない請求があるなど、クレジットカード取引に関する相談窓口。（※カードの緊急停止はカード裏面の連絡先へ！）',
    phones: [{ label: '03-5645-3361', href: 'tel:0356453361', sub: '電話をかける' }],
  },
  {
    category: 'phone',
    icon: '🪪',
    name: 'マイナンバー総合フリーダイヤル',
    extra: true,
    desc: 'マイナンバーカードやスマホ用電子証明書の紛失・盗難による一時利用停止（24時間365日受付）や、マイナンバーを聞き出されて不安なときの相談窓口。',
    phones: [
      { label: '0120-95-0178', href: 'tel:0120950178', sub: '電話をかける（無料）' },
      { label: '050-3818-1250', href: 'tel:05038181250', sub: 'IP電話等でつながらない場合（有料）', secondary: true },
    ],
  },
];

function el(tag, className = '', text = '') {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== '') node.textContent = text;
  return node;
}

export class ContactsView {
  /**
   * @param {HTMLElement} container
   * @param {{ onNavigateTitle?: () => void }} callbacks
   */
  constructor(container, callbacks = {}) {
    this.container = container;
    this.callbacks = callbacks;
    this.selected = 'ALL';
    this.activeModal = null;
    this.lastTriggerEl = null;
    this.handleKeyDown = (event) => {
      if (event.key === 'Escape') this.closeDialConfirm();
    };
    this.render();
  }

  render() {
    this.closeDialConfirm(false);
    this.container.innerHTML = '';
    this.container.classList.add('edo-contacts-view');

    // Header (かわら版風)
    const head = el('section', 'edo-head');
    head.appendChild(el('div', 'edo-seigaiha-band'));
    const headBody = el('div', 'edo-head-body');
    headBody.appendChild(el('span', 'edo-lantern', '🏮'));
    const headText = el('div', 'edo-head-text');
    headText.appendChild(el('p', 'edo-kicker', '〜 困ったときの お助け連絡帖 〜'));
    headText.appendChild(el('h2', 'edo-title', '詐欺対策・トラブル対応 お助け連絡帖'));
    headText.appendChild(
      el(
        'p',
        'edo-lead',
        '「あれ？あやしいぞ」と思ったら、ひとりで悩まず、まずご相談を。番号のボタンをタップすると、確認後、そのまま電話がかかります。'
      )
    );
    headBody.appendChild(headText);
    headBody.appendChild(el('span', 'edo-lantern', '🏮'));
    head.appendChild(headBody);
    head.appendChild(el('div', 'edo-seigaiha-band'));
    this.container.appendChild(head);

    // Filter tabs (色札)
    const tabs = el('div', 'edo-tabs');
    tabs.setAttribute('role', 'group');
    tabs.setAttribute('aria-label', '場面で絞り込む');
    const tabDefs = [{ key: 'ALL', label: '🎴 すべて表示' }, ...CATEGORIES];
    tabDefs.forEach((def) => {
      const btn = el(
        'button',
        `edo-tab edo-tab-${def.key} ${this.selected === def.key ? 'is-active' : ''}`,
        def.label
      );
      btn.type = 'button';
      btn.setAttribute('aria-pressed', String(this.selected === def.key));
      btn.addEventListener('click', () => {
        this.selected = def.key;
        this.render();
      });
      tabs.appendChild(btn);
    });
    this.container.appendChild(tabs);

    // Volumes
    CATEGORIES.forEach((cat) => {
      if (this.selected !== 'ALL' && this.selected !== cat.key) return;
      const items = CONTACTS.filter((c) => c.category === cat.key);
      const section = el('section', `edo-volume edo-volume-${cat.key}`);
      const vh = el('h3', 'edo-volume-heading');
      vh.appendChild(el('span', 'edo-volume-tag', cat.volume));
      vh.appendChild(el('span', 'edo-volume-title', cat.title));
      section.appendChild(vh);

      items.forEach((c) => section.appendChild(this.renderCard(c)));
      this.container.appendChild(section);
    });

    // Card memo
    const memo = el('section', 'edo-memo');
    memo.appendChild(el('h3', 'edo-memo-title', '💳 カード・口座を止めたいとき'));
    memo.appendChild(
      el(
        'p',
        'edo-memo-text',
        'クレジットカードは「カード裏面」、キャッシュカードは「取引している銀行」の紛失・盗難受付（多くは24時間）へすぐ連絡しましょう。連絡先は、相手に言われた番号ではなく、カードや通帳に書かれた番号で確かめてください。'
      )
    );
    this.container.appendChild(memo);

    const back = el('button', 'btn btn-edo-back btn-large', '🏠 TOP画面へもどる');
    back.type = 'button';
    back.addEventListener('click', () => this.callbacks.onNavigateTitle?.());
    this.container.appendChild(back);
  }

  renderCard(c) {
    const card = el('article', `edo-card ${c.urgent ? 'is-urgent' : ''}`);
    const top = el('div', 'edo-card-top');
    top.appendChild(el('span', 'edo-crest', c.icon));
    const nameBox = el('div', 'edo-card-namebox');
    if (c.extra) nameBox.appendChild(el('span', 'edo-extra-badge', '🌸 あわせて安心・関連窓口'));
    nameBox.appendChild(el('h4', 'edo-card-name', c.name));
    top.appendChild(nameBox);
    card.appendChild(top);

    card.appendChild(el('p', 'edo-card-desc', c.desc));

    const phones = el('div', 'edo-phones');
    (c.links || []).forEach((link) => {
      const a = document.createElement('a');
      a.className = 'edo-link-btn';
      a.href = link.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', `${c.name} ${link.label}（新しいタブで開く）`);
      const icon = el('span', 'edo-tel-icon', '📝');
      icon.setAttribute('aria-hidden', 'true');
      a.appendChild(icon);
      a.appendChild(el('span', 'edo-link-label', link.label));
      phones.appendChild(a);
    });
    (c.phones || []).forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `edo-tel-btn ${p.secondary ? 'is-secondary' : ''} ${c.urgent ? 'is-urgent' : ''}`;
      btn.setAttribute('aria-label', `${c.name} ${p.label} の発信確認を開く`);
      const icon = el('span', 'edo-tel-icon', '📞');
      icon.setAttribute('aria-hidden', 'true');
      btn.appendChild(icon);
      btn.appendChild(el('span', 'edo-tel-num', p.label));
      btn.addEventListener('click', () => this.openDialConfirm(c, p, btn));
      phones.appendChild(btn);
    });
    card.appendChild(phones);

    if (c.note) card.appendChild(el('p', 'edo-card-note', c.note));
    return card;
  }

  openDialConfirm(contact, phone, triggerEl) {
    this.closeDialConfirm(false);
    this.lastTriggerEl = triggerEl || null;

    const backdrop = el('div', 'edo-dial-modal-backdrop');
    const modal = el('div', 'edo-dial-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'edo-dial-modal-title');
    modal.setAttribute('aria-describedby', 'edo-dial-modal-desc');

    const title = el('p', 'edo-dial-modal-name', contact.name);
    title.id = 'edo-dial-modal-title';
    modal.appendChild(title);

    if (phone.secondary && phone.sub) {
      modal.appendChild(el('p', 'edo-dial-modal-sub', phone.sub));
    }

    modal.appendChild(el('p', 'edo-dial-modal-number', phone.label));

    const desc = el('p', 'edo-dial-modal-desc', 'この番号にダイヤルしますか？');
    desc.id = 'edo-dial-modal-desc';
    modal.appendChild(desc);

    const actions = el('div', 'edo-dial-modal-actions');

    const confirmLink = el(
      'a',
      `edo-dial-confirm-btn ${contact.urgent ? 'is-urgent' : ''}`,
      'ダイヤルする'
    );
    confirmLink.href = phone.href;
    confirmLink.addEventListener('click', () => this.closeDialConfirm(false));

    const cancelBtn = el('button', 'edo-dial-cancel-btn', 'キャンセル');
    cancelBtn.type = 'button';
    cancelBtn.addEventListener('click', () => this.closeDialConfirm(true));

    actions.appendChild(confirmLink);
    actions.appendChild(cancelBtn);
    modal.appendChild(actions);

    backdrop.appendChild(modal);
    backdrop.addEventListener('click', (event) => {
      if (event.target === backdrop) this.closeDialConfirm(true);
    });

    this.container.appendChild(backdrop);
    this.activeModal = backdrop;
    document.addEventListener('keydown', this.handleKeyDown);
    cancelBtn.focus();
  }

  closeDialConfirm(restoreFocus = true) {
    document.removeEventListener('keydown', this.handleKeyDown);
    if (this.activeModal) {
      this.activeModal.remove();
      this.activeModal = null;
    }
    if (restoreFocus && this.lastTriggerEl?.isConnected) {
      this.lastTriggerEl.focus();
    }
    this.lastTriggerEl = null;
  }
}
