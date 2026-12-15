/**
 * Clean scene text for natural Japanese speech synthesis.
 * Trims whitespace and strips outer Japanese quotation marks.
 * @param {string} rawText
 * @returns {string}
 */
export function cleanSpeechText(rawText) {
  let text = (rawText || '').trim();
  if (!text) return '';

  const pairs = [
    ['「', '」'],
    ['『', '』'],
  ];
  for (const [open, close] of pairs) {
    if (text.startsWith(open) && text.endsWith(close) && text.length >= 2) {
      text = text.slice(1, -1).trim();
      break;
    }
  }

  return text
    .replace(/#9110/g, 'シャープ、きゅういちいちぜろ')
    .replace(/110番/g, 'ひゃくとおばん')
    .replace(/在庫処分50%OFF/gi, 'ざいこしょぶん、ごじゅっぱーせんとおふ')
    .replace(/50%OFF/gi, 'ごじゅっぱーせんとおふ')
    .replace(/188|１８８/g, 'いちはちはち')
    .replace(/\bIPA\b/g, 'アイピーエー')
    .replace(/IP電話/g, 'アイピーでんわ')
    .replace(/AI/g, 'エーアイ')
    .replace(/お父さん/g, 'おとうさん')
    .replace(/お母さん/g, 'おかあさん')
    .replace(/君しか/g, 'きみしか')
    .replace(/示談金/g, 'じだんきん')
    .replace(/何が/g, 'なにが')
    .replace(/今日中に/g, 'きょうじゅうに')
    .replace(/午前中着/g, 'ごぜんちゅうちゃく')
    .replace(/〇〇/g, 'まるまる')
    .replace(/SMS/g, 'エスエムエス')
    .replace(/SNS/g, 'エスエヌエス')
    .replace(/URL/g, 'ユーアールエル')
    .replace(/本日中/g, 'ほんじつちゅう')
    .replace(/急かし/g, 'せかし')
    .replace(/焦らせて/g, 'あせらせて')
    .replace(/裏面/g, 'うらめん')
    .replace(/偽サイト/g, 'にせサイト')
    .replace(/お茶/g, 'おちゃ')
    .replace(/3つ/g, 'みっつ')
    .replace(/[5５]つ/g, 'いつつ')
    .replace(/30万円/g, 'さんじゅうまんえん')
    .replace(/\bATM\b/g, 'エーティーエム')
    .replace(/100%/g, 'ひゃくパーセント')
    .replace(/\+1\b/g, 'プラスいち')
    .replace(/\+44\b/g, 'プラスよんじゅうよん')
    .replace(/\+852\b/g, 'プラスはちごうに')
    .replace(/…+/g, '、')
    .replace(/\.{3,}/g, '、');
}

/**
 * Map a speaker label from scenario CSV to a normalized role key.
 * @param {string} speaker
 * @returns {'narrator'|'you'|'daughter'|'guide'|'praise'|'trap'}
 */
export function getSpeakerRole(speaker) {
  const name = (speaker || '').trim();
  if (name.includes('称賛') || name.includes('ほめ') || name === 'praise') {
    return 'praise';
  }
  if (
    name.includes('罠') ||
    name.includes('警告') ||
    name.includes('偽警察') ||
    name.includes('偽通信') ||
    name.includes('偽キャリア') ||
    name.includes('偽サポート') ||
    name.includes('偽投資') ||
    name.includes('偽の娘') ||
    name.includes('偽の孫') ||
    name.includes('AI音声') ||
    name.includes('偽海外駐在員') ||
    name.includes('偽の恋人') ||
    name.includes('偽ショップ') ||
    name.includes('詐欺') ||
    name === 'trap'
  ) {
    return 'trap';
  }
  if (name.includes('公式サポート')) {
    return 'femaleSupport';
  }
  if (
    name.includes('兄') ||
    name.includes('父') ||
    name.includes('弟') ||
    name.includes('夫') ||
    name.includes('孫・ユウト') ||
    name.includes('相談員')
  ) {
    return 'maleSupport';
  }
  if (name.includes('娘') || name.includes('姉') || name.includes('家族') || name.includes('友人')) {
    return 'daughter';
  }
  if (name.includes('あなた') || name.includes('私')) {
    return 'you';
  }
  if (name.includes('案内')) {
    return 'guide';
  }
  return 'narrator';
}

const ROLE_VOICE_KEYWORDS = {
  trap: ['ichiro', 'hattori', 'otoya', 'keita', 'daichi', 'naoki', 'male', '男性', 'google 日本語'],
  narrator: ['keita', 'google 日本語', 'nanami', 'sayaka', 'otoya', 'hattori', 'ichiro', 'kyoko', 'male', '男性'],
  you: ['haruka', 'nanami', 'kyoko', 'sayaka', 'jab', 'google 日本語'],
  daughter: ['ayumi', 'mayu', 'shiori', 'sayaka', 'nanami', 'o-ren', 'oren', 'jac', 'google 日本語'],
};

const PREGENERATED_SCENE_IDS = new Set([
  'ep1_01',
  'ep1_02',
  'ep1_03',
  'ep1_04',
  'ep1_05',
  'ep1_06',
  'ep1_07',
  'ep1_08',
  'ep1_09',
  'ep1_url_1',
  'ep1_url_2',
  'ep1_url_choice',
  'ep1_app_1',
  'ep1_call_1',
  'ep1_call_2',
  'ep1_end_best',
  'ep1_end_recover',
  'ep1_end_learn',
  'ep2_01',
  'ep2_02',
  'ep2_03',
  'ep2_04',
  'ep2_05',
  'ep2_06',
  'ep2_07',
  'ep2_08',
  'ep2_family_1',
  'ep2_09',
  'ep2_card_1',
  'ep2_card_2',
  'ep2_scam_1',
  'ep2_scam_2',
  'ep2_scam_choice',
  'ep2_end_best',
  'ep2_end_recover',
  'ep2_end_learn',
  'ep3_01',
  'ep3_02',
  'ep3_03',
  'ep3_04',
  'ep3_05',
  'ep3_06',
  'ep3_07',
  'ep3_08',
  'ep3_url_1',
  'ep3_url_2',
  'ep3_url_choice',
  'ep3_web_1',
  'ep3_web_2',
  'ep3_call_1',
  'ep3_call_2',
  'ep3_end_best',
  'ep3_end_recover',
  'ep3_end_learn',
  'ep4_01',
  'ep4_02',
  'ep4_03',
  'ep4_04',
  'ep4_05',
  'ep4_06',
  'ep4_07',
  'ep4_08',
  'ep4_09',
  'ep4_10',
  'ep4_scam_1',
  'ep4_scam_2',
  'ep4_scam_choice',
  'ep4_family_1',
  'ep4_official_1',
  'ep4_official_2',
  'ep4_end_best',
  'ep4_end_recover',
  'ep4_end_learn',
  'ep5_01',
  'ep5_02',
  'ep5_03',
  'ep5_04',
  'ep5_05',
  'ep5_06',
  'ep5_07',
  'ep5_08',
  'ep5_09',
  'ep5_10',
  'ep5_scam_1',
  'ep5_scam_2',
  'ep5_scam_choice',
  'ep5_9110_1',
  'ep5_9110_2',
  'ep5_family_1',
  'ep5_end_best',
  'ep5_end_recover',
  'ep5_end_learn',
  'ep6_01',
  'ep6_02',
  'ep6_03',
  'ep6_04',
  'ep6_05',
  'ep6_06',
  'ep6_07',
  'ep6_08',
  'ep6_09',
  'ep6_10',
  'ep6_scam_1',
  'ep6_scam_2',
  'ep6_scam_choice',
  'ep6_family_1',
  'ep6_verify_1',
  'ep6_verify_2',
  'ep6_end_best',
  'ep6_end_recover',
  'ep6_end_learn',
  'ep7_01',
  'ep7_02',
  'ep7_03',
  'ep7_04',
  'ep7_05',
  'ep7_06',
  'ep7_07',
  'ep7_08',
  'ep7_09',
  'ep7_10',
  'ep7_scam_1',
  'ep7_scam_2',
  'ep7_scam_choice',
  'ep7_friend_1',
  'ep7_consult_1',
  'ep7_consult_2',
  'ep7_end_best',
  'ep7_end_recover',
  'ep7_end_learn',
  'ep8_01',
  'ep8_02',
  'ep8_03',
  'ep8_04',
  'ep8_05',
  'ep8_06',
  'ep8_07',
  'ep8_08',
  'ep8_09',
  'ep8_family_1',
  'ep8_consult_1',
  'ep8_consult_2',
  'ep8_scam_1',
  'ep8_scam_2',
  'ep8_scam_choice',
  'ep8_end_best',
  'ep8_end_recover',
  'ep8_end_learn',
  'ep9_01',
  'ep9_02',
  'ep9_03',
  'ep9_04',
  'ep9_05',
  'ep9_06',
  'ep9_07',
  'ep9_08',
  'ep9_family_1',
  'ep9_09',
  'ep9_consult_1',
  'ep9_consult_2',
  'ep9_scam_1',
  'ep9_scam_2',
  'ep9_scam_choice',
  'ep9_end_best',
  'ep9_end_recover',
  'ep9_end_learn',
  'ep10_01',
  'ep10_02',
  'ep10_03',
  'ep10_04',
  'ep10_05',
  'ep10_06',
  'ep10_07',
  'ep10_08',
  'ep10_scam_1',
  'ep10_scam_2',
  'ep10_scam_choice',
  'ep10_family_1',
  'ep10_188_1',
  'ep10_188_2',
  'ep10_end_best',
  'ep10_end_recover',
  'ep10_end_learn',
  'ep11_01',
  'ep11_02',
  'ep11_03',
  'ep11_04',
  'ep11_05',
  'ep11_06',
  'ep11_07',
  'ep11_08',
  'ep11_family_1',
  'ep11_09',
  'ep11_consult_1',
  'ep11_consult_2',
  'ep11_scam_1',
  'ep11_scam_2',
  'ep11_scam_choice',
  'ep11_end_best',
  'ep11_end_recover',
  'ep11_end_learn',
  'ep12_01',
  'ep12_02',
  'ep12_03',
  'ep12_04',
  'ep12_05',
  'ep12_06',
  'ep12_07',
  'ep12_08',
  'ep12_family_1',
  'ep12_09',
  'ep12_consult_1',
  'ep12_consult_2',
  'ep12_scam_1',
  'ep12_scam_2',
  'ep12_scam_choice',
  'ep12_end_best',
  'ep12_end_recover',
  'ep12_end_learn',
  'ep13_01',
  'ep13_02',
  'ep13_03',
  'ep13_04',
  'ep13_05',
  'ep13_06',
  'ep13_07',
  'ep13_08',
  'ep13_family_1',
  'ep13_09',
  'ep13_consult_1',
  'ep13_consult_2',
  'ep13_scam_1',
  'ep13_scam_2',
  'ep13_scam_choice',
  'ep13_end_best',
  'ep13_end_recover',
  'ep13_end_learn',
  'ep14_01',
  'ep14_02',
  'ep14_03',
  'ep14_04',
  'ep14_05',
  'ep14_06',
  'ep14_07',
  'ep14_08',
  'ep14_family_1',
  'ep14_09',
  'ep14_consult_1',
  'ep14_consult_2',
  'ep14_scam_1',
  'ep14_scam_2',
  'ep14_scam_choice',
  'ep14_end_best',
  'ep14_end_recover',
  'ep14_end_learn',
  'ep15_01',
  'ep15_02',
  'ep15_03',
  'ep15_04',
  'ep15_05',
  'ep15_06',
  'ep15_07',
  'ep15_08',
  'ep15_family_1',
  'ep15_09',
  'ep15_police_1',
  'ep15_police_2',
  'ep15_scam_1',
  'ep15_scam_2',
  'ep15_scam_choice',
  'ep15_end_best',
  'ep15_end_recover',
  'ep15_end_learn',
]);

const VOICE_PROFILES_DISTINCT = {
  narrator: { rate: 1.15, pitch: 1.02 },
  you: { rate: 0.87, pitch: 0.94 },
  daughter: { rate: 1.05, pitch: 1.26 },
  guide: { rate: 0.92, pitch: 1.04 },
  praise: { rate: 0.98, pitch: 1.22 },
  trap: { rate: 0.94, pitch: 0.78 },
  maleSupport: { rate: 0.96, pitch: 1.04 },
  femaleSupport: { rate: 0.96, pitch: 1.12 },
};

const VOICE_PROFILES_SINGLE = {
  narrator: { rate: 1.15, pitch: 0.98 },
  you: { rate: 0.86, pitch: 1.0 },
  daughter: { rate: 1.07, pitch: 1.42 },
  guide: { rate: 0.92, pitch: 1.06 },
  praise: { rate: 0.98, pitch: 1.3 },
  trap: { rate: 0.94, pitch: 0.72 },
  maleSupport: { rate: 0.96, pitch: 0.88 },
  femaleSupport: { rate: 0.96, pitch: 1.24 },
};

/**
 * Assign distinct Japanese voices to narrator, protagonist ('you'), and daughter
 * from the available browser voices when multiple voices exist.
 * @param {Array<SpeechSynthesisVoice>} voices
 * @returns {{ roleVoices: Record<string, SpeechSynthesisVoice|null>, distinctCount: number }}
 */
export function assignRoleVoices(voices) {
  if (!Array.isArray(voices) || !voices.length) {
    return { roleVoices: {}, distinctCount: 0 };
  }

  const jaVoicesRaw = voices.filter(
    (v) => typeof v?.lang === 'string' && v.lang.toLowerCase().startsWith('ja')
  );
  if (!jaVoicesRaw.length) {
    return { roleVoices: {}, distinctCount: 0 };
  }

  // Prefer ja-JP voices first and deduplicate by voiceURI/name
  const sortedJa = [
    ...jaVoicesRaw.filter((v) => v.lang.toLowerCase() === 'ja-jp'),
    ...jaVoicesRaw.filter((v) => v.lang.toLowerCase() !== 'ja-jp'),
  ];
  const seenIds = new Set();
  const pool = [];
  for (const voice of sortedJa) {
    const id = voice.voiceURI || voice.name || '';
    if (id && seenIds.has(id)) continue;
    if (id) seenIds.add(id);
    pool.push(voice);
  }

  const usedIds = new Set();
  const getVoiceId = (v) => v?.voiceURI || v?.name || '';

  const pickVoiceForRole = (keywords) => {
    for (const kw of keywords) {
      const match = pool.find((v) => {
        const id = getVoiceId(v);
        return !usedIds.has(id) && (v.name || '').toLowerCase().includes(kw);
      });
      if (match) {
        usedIds.add(getVoiceId(match));
        return match;
      }
    }

    const unused = pool.find((v) => !usedIds.has(getVoiceId(v)));
    if (unused) {
      usedIds.add(getVoiceId(unused));
      return unused;
    }

    return pool[0] || null;
  };

  const trap = pickVoiceForRole(ROLE_VOICE_KEYWORDS.trap);
  const narrator = pickVoiceForRole(ROLE_VOICE_KEYWORDS.narrator);
  const you = pickVoiceForRole(ROLE_VOICE_KEYWORDS.you);
  const daughter = pickVoiceForRole(ROLE_VOICE_KEYWORDS.daughter);
  const guide = narrator || pool[0] || null;
  const praise = daughter || you || guide || pool[0] || null;
  const trapId = getVoiceId(trap);
  const maleKeywords = ['keita', 'otoya', 'hattori', 'ichiro', 'daichi', 'naoki', 'male', '男性'];
  const maleSupport =
    pool.find((v) => {
      const id = getVoiceId(v);
      return id !== trapId && maleKeywords.some((kw) => (v.name || '').toLowerCase().includes(kw));
    }) ||
    trap ||
    narrator ||
    pool[0] ||
    null;
  const femaleSupport = daughter || you || pool[0] || null;

  const distinctCount = new Set(
    [trap, narrator, you, daughter].map(getVoiceId).filter(Boolean)
  ).size;

  return {
    roleVoices: { narrator, you, daughter, guide, praise, trap, maleSupport, femaleSupport },
    distinctCount,
  };
}

/**
 * Return senior-friendly speech rate and pitch profile based on speaker role.
 * When only a single Japanese voice exists on the device, widens pitch/rate
 * separation so characters remain distinguishable.
 * @param {string} speaker
 * @param {{ hasDistinctVoices?: boolean }} [options]
 * @returns {{ rate: number, pitch: number }}
 */
export function getSpeakerVoiceProfile(speaker, { hasDistinctVoices = true } = {}) {
  const role = getSpeakerRole(speaker);
  const table = hasDistinctVoices ? VOICE_PROFILES_DISTINCT : VOICE_PROFILES_SINGLE;
  return table[role] || table.narrator;
}

/**
 * Determine playback speed multiplier for a scenario scene.
 * @param {Record<string, string>|null|undefined} scene
 * @param {string} [scenarioDir]
 * @returns {number}
 */
export function getScenePlaybackRate(scene, scenarioDir = '') {
  return 1;
}

/**
 * Browser Web Speech API wrapper for reading story scenes aloud.
 */
export class SpeechPlayer {
  constructor() {
    this.enabled = true;
    this.roleVoices = {};
    this.hasDistinctVoices = false;
    this._pendingTimer = null;
    this._currentUtterance = null;
    this._currentAudio = null;
    this._missingAudioUrls = new Set();
    this._audioCtx = null;
    this._speakToken = 0;

    if (this._isWebSpeechSupported()) {
      this._refreshVoices();
      const synth = window.speechSynthesis;
      if (typeof synth.addEventListener === 'function') {
        synth.addEventListener('voiceschanged', () => this._refreshVoices());
      } else {
        synth.onvoiceschanged = () => this._refreshVoices();
      }
    }
  }

  /**
   * Check whether browser Web Speech synthesis is available.
   * @returns {boolean}
   */
  _isWebSpeechSupported() {
    return (
      typeof window !== 'undefined' &&
      'speechSynthesis' in window &&
      typeof SpeechSynthesisUtterance !== 'undefined'
    );
  }

  /**
   * Check whether audio file playback or Web Speech synthesis is available.
   * @returns {boolean}
   */
  isSupported() {
    return this._isWebSpeechSupported() || typeof Audio !== 'undefined';
  }

  /**
   * Assign available Japanese voices to character roles.
   */
  _refreshVoices() {
    if (!this._isWebSpeechSupported()) return;
    const voices = window.speechSynthesis.getVoices?.() || [];
    if (!voices.length) return;

    const { roleVoices, distinctCount } = assignRoleVoices(voices);
    this.roleVoices = roleVoices;
    this.hasDistinctVoices = distinctCount >= 2;
  }

  /**
   * Enable or disable automatic scene speech.
   * @param {boolean} flag
   */
  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) {
      this.stop();
    }
  }

  /**
   * Immediately cancel any pending timer, active WAV audio, or queued speech synthesis.
   */
  stop() {
    this._speakToken += 1;
    if (this._pendingTimer !== null) {
      clearTimeout(this._pendingTimer);
      this._pendingTimer = null;
    }
    this._currentUtterance = null;

    if (this._currentAudio) {
      const audio = this._currentAudio;
      this._currentAudio = null;
      audio.onended = null;
      audio.onerror = null;
      try {
        audio.pause();
        audio.currentTime = 0;
      } catch {
        // Ignore audio element reset errors
      }
    }

    if (!this._isWebSpeechSupported()) return;
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }
  }

  /**
   * Split Japanese prose into expressive clauses preserving ending punctuation.
   * @param {string} text
   * @returns {string[]}
   */
  _splitSpeechSentences(text) {
    const rawMatches = text.match(/[^。！？!?]+[。！？!?]*/g);
    if (!rawMatches) return [text];
    const chunks = rawMatches.map((s) => s.trim()).filter(Boolean);
    return chunks.length ? chunks : [text];
  }

  /**
   * Compute subtle human-like rate, pitch, and pause timing per sentence.
   * @param {string} sentence
   * @param {{ rate: number, pitch: number }} baseProfile
   * @param {string} role
   * @param {number} [rateMultiplier]
   * @returns {{ rate: number, pitch: number, pauseMs: number }}
   */
  _getSentenceIntonation(sentence, baseProfile, role, rateMultiplier = 1) {
    const clamp = (val, min, max) => Math.min(max, Math.max(min, val));
    const safeMultiplier = Number.isFinite(rateMultiplier) && rateMultiplier > 0 ? rateMultiplier : 1;
    let rateDelta = 0;
    let pitchDelta = 0;
    let pauseMs = 140;

    if (/[？?]$/.test(sentence)) {
      pitchDelta += 0.08;
      rateDelta -= 0.02;
      pauseMs = 190;
    } else if (/[！!]$/.test(sentence)) {
      pitchDelta += role === 'trap' ? -0.04 : 0.05;
      rateDelta += 0.04;
      pauseMs = 175;
    }

    const maxRate =
      safeMultiplier > 1
        ? Math.min(3.0, Math.max(1.45, Number((1.45 * safeMultiplier).toFixed(2))))
        : 1.45;
    const scaledRate = (baseProfile.rate + rateDelta) * safeMultiplier;
    const scaledPauseMs = safeMultiplier > 1 ? Math.round(pauseMs / safeMultiplier) : pauseMs;

    return {
      rate: clamp(Number(scaledRate.toFixed(2)), 0.72, maxRate),
      pitch: clamp(Number((baseProfile.pitch + pitchDelta).toFixed(2)), 0.55, 1.85),
      pauseMs: scaledPauseMs,
    };
  }

  /**
   * Speak the given text with role-appropriate voice, natural sentence inflection, and pauses.
   * @param {string} text
   * @param {{ speaker?: string, rateMultiplier?: number }} [options]
   * @returns {boolean}
   */
  speak(text, { speaker = '', rateMultiplier = 1 } = {}) {
    if (!this._isWebSpeechSupported()) {
      this.stop();
      return false;
    }

    const synth = window.speechSynthesis;
    const wasBusy = Boolean(synth.speaking || synth.pending);
    this.stop();

    const cleaned = cleanSpeechText(text);
    if (!cleaned) return false;

    if (!Object.keys(this.roleVoices).length) {
      this._refreshVoices();
    }

    const token = this._speakToken;
    const role = getSpeakerRole(speaker);
    const baseProfile = getSpeakerVoiceProfile(speaker, {
      hasDistinctVoices: this.hasDistinctVoices,
    });
    const sentences = this._splitSpeechSentences(cleaned);

    const speakChunk = (index) => {
      if (token !== this._speakToken || index >= sentences.length) {
        return;
      }
      const chunk = sentences[index];
      const intonation = this._getSentenceIntonation(chunk, baseProfile, role, rateMultiplier);
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.lang = 'ja-JP';
      if (this.roleVoices[role]) {
        utterance.voice = this.roleVoices[role];
      }
      utterance.rate = intonation.rate;
      utterance.pitch = intonation.pitch;

      const handleDone = () => {
        if (this._currentUtterance === utterance) {
          this._currentUtterance = null;
        }
        if (token !== this._speakToken || index + 1 >= sentences.length) return;
        this._pendingTimer = setTimeout(() => {
          this._pendingTimer = null;
          speakChunk(index + 1);
        }, intonation.pauseMs);
      };

      utterance.onend = handleDone;
      utterance.onerror = () => {
        if (this._currentUtterance === utterance) {
          this._currentUtterance = null;
        }
      };

      this._currentUtterance = utterance;
      if (synth.paused && typeof synth.resume === 'function') {
        synth.resume();
      }
      synth.speak(utterance);
    };

    if (wasBusy) {
      this._pendingTimer = setTimeout(() => {
        this._pendingTimer = null;
        speakChunk(0);
      }, 60);
    } else {
      speakChunk(0);
    }

    return true;
  }

  /**
   * Lazily initialize Web Audio context inside a user gesture or playback flow.
   * @returns {AudioContext|null}
   */
  _getAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    try {
      if (!this._audioCtx) {
        this._audioCtx = new AudioCtx();
      }
      if (this._audioCtx.state === 'suspended' && typeof this._audioCtx.resume === 'function') {
        this._audioCtx.resume().catch(() => {});
      }
      return this._audioCtx;
    } catch {
      return null;
    }
  }

  /**
   * Schedule a single synthesized tone with smooth attack and decay.
   * @param {AudioContext} ctx
   * @param {number} startTime
   * @param {number} freq
   * @param {number} duration
   * @param {{ type?: OscillatorType, peak?: number, endFreq?: number|null }} [options]
   */
  _playTone(ctx, startTime, freq, duration, { type = 'sine', peak = 0.14, endFreq = null } = {}) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  /**
   * Play lightweight celebratory or warning sound effects via Web Audio API.
   * @param {'praise'|'trap'|'apple'|'fanfare'} type
   */
  playSfx(type) {
    if (!this.enabled) return;
    const ctx = this._getAudioContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + 0.01;
      if (type === 'praise') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          this._playTone(ctx, now + idx * 0.08, freq, 0.24, {
            type: idx === 3 ? 'sine' : 'triangle',
            peak: idx === 3 ? 0.16 : 0.13,
          });
        });
      } else if (type === 'trap') {
        // Sharp wooden clapper pop followed by dramatic low descending warning tones
        this._playTone(ctx, now, 980, 0.06, { type: 'square', peak: 0.08, endFreq: 380 });
        [392, 311.13, 233.08].forEach((freq, idx) => {
          this._playTone(ctx, now + 0.04 + idx * 0.11, freq, 0.24, {
            type: idx === 0 ? 'triangle' : 'sawtooth',
            peak: idx === 0 ? 0.12 : 0.075,
          });
        });
      } else if (type === 'apple') {
        this._playTone(ctx, now, 783.99, 0.13, { type: 'sine', peak: 0.14 });
        this._playTone(ctx, now + 0.075, 1046.5, 0.22, { type: 'sine', peak: 0.16 });
      } else if (type === 'fanfare') {
        const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1318.5];
        notes.forEach((freq, idx) => {
          const t = now + idx * 0.085;
          const isFinal = idx === notes.length - 1;
          this._playTone(ctx, t, freq, isFinal ? 0.65 : 0.22, {
            type: isFinal ? 'triangle' : 'sine',
            peak: isFinal ? 0.16 : 0.12,
          });
        });
        // Warm ending chord + shimmer overtones
        [523.25, 659.25, 783.99, 1046.5].forEach((freq) => {
          this._playTone(ctx, now + 0.56, freq, 0.72, { type: 'triangle', peak: 0.07 });
        });
        [1567.98, 2093.0].forEach((freq, idx) => {
          this._playTone(ctx, now + 0.68 + idx * 0.1, freq, 0.35, { type: 'sine', peak: 0.06 });
        });
      }
    } catch {
      // Ignore audio scheduling errors in restricted browser environments
    }
  }

  /**
   * Play feedback SFX and speak feedback text with praise or trap voice styling.
   * @param {string} text
   * @param {'praise'|'trap'|'fanfare'} [kind]
   * @returns {boolean}
   */
  speakFeedback(text, kind = 'praise') {
    if (!this.enabled) return false;
    this.playSfx(kind);
    return this.speak(text, { speaker: kind === 'trap' ? '罠' : '称賛' });
  }

  /**
   * Play a pre-generated audio file (e.g. AivisSpeech WAV) with optional Web Speech fallback.
   * @param {string} url
   * @param {{ fallbackText?: string, fallbackSpeaker?: string, force?: boolean, playbackRate?: number }} [options]
   * @returns {boolean}
   */
  playAudioFile(url, { fallbackText = '', fallbackSpeaker = '', force = false, playbackRate = 1 } = {}) {
    if (!this.enabled && !force) return false;
    this.stop();

    const safeRate = Number.isFinite(playbackRate) && playbackRate > 0 ? playbackRate : 1;

    if (!url || typeof Audio === 'undefined' || this._missingAudioUrls.has(url)) {
      return fallbackText
        ? this.speak(fallbackText, { speaker: fallbackSpeaker, rateMultiplier: safeRate })
        : false;
    }

    const requestUrl = url.startsWith('data:')
      ? url
      : `${url}${url.includes('?') ? '&' : '?'}v=20261215-10`;
    const audio = new Audio(requestUrl);
    audio.preload = 'auto';
    audio.defaultPlaybackRate = safeRate;
    audio.playbackRate = safeRate;
    this._currentAudio = audio;

    const fallbackToSpeech = () => {
      if (this._currentAudio === audio) {
        this._currentAudio = null;
      }
      this._missingAudioUrls.add(url);
      if (fallbackText && (this.enabled || force)) {
        this.speak(fallbackText, { speaker: fallbackSpeaker, rateMultiplier: safeRate });
      }
    };

    audio.onended = () => {
      if (this._currentAudio === audio) {
        this._currentAudio = null;
      }
    };
    audio.onerror = fallbackToSpeech;

    try {
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err) => {
          if (err?.name === 'NotAllowedError') {
            if (this._currentAudio === audio) {
              this._currentAudio = null;
            }
            return;
          }
          fallbackToSpeech();
        });
      }
      return true;
    } catch {
      fallbackToSpeech();
      return false;
    }
  }

  /**
   * Resolve pre-generated AivisSpeech WAV URL for a scenario scene if present.
   * @param {Record<string, string>|null|undefined} scene
   * @param {string} [scenarioDir]
   * @returns {string}
   */
  getSceneAudioUrl(scene, scenarioDir = '') {
    const sceneId = (scene?.scene_id || '').trim();
    const rawDir = (scenarioDir || '').trim();
    let baseDir = '';
    if (rawDir) {
      baseDir = rawDir.endsWith('/') ? rawDir : `${rawDir}/`;
    } else {
      const epMatch = sceneId.match(/^ep(\d+)_/i);
      if (epMatch) {
        const epFolder = String(Number(epMatch[1])).padStart(2, '0');
        baseDir = `./data/scenarios/${epFolder}/`;
      }
    }

    const explicit = (scene?.audio_file || '').trim();
    if (explicit) {
      if (/^(https?:\/\/|\/|\.\/|data:)/i.test(explicit)) {
        return explicit;
      }
      return baseDir ? `${baseDir}${explicit}` : explicit;
    }
    if (PREGENERATED_SCENE_IDS.has(sceneId)) {
      return baseDir ? `${baseDir}${sceneId}.wav` : `./data/public/sounds/${sceneId}.wav`;
    }
    return '';
  }

  /**
   * Speak a scenario scene using pre-generated WAV if available, or Web Speech fallback.
   * @param {Record<string, string>|null|undefined} scene
   * @param {{ force?: boolean, scenarioDir?: string }} [options]
   * @returns {boolean}
   */
  speakScene(scene, { force = false, scenarioDir = '' } = {}) {
    if (!scene) return false;
    if (!this.enabled && !force) return false;

    const text = scene.text || '';
    const speaker = (scene.speaker || '').trim();
    const audioUrl = this.getSceneAudioUrl(scene, scenarioDir);
    const playbackRate = getScenePlaybackRate(scene, scenarioDir);
    if (audioUrl) {
      return this.playAudioFile(audioUrl, {
        fallbackText: text,
        fallbackSpeaker: speaker,
        force,
        playbackRate,
      });
    }
    return this.speak(text, { speaker, rateMultiplier: playbackRate });
  }

  /**
   * Automatically speak the scene text if speech is enabled and text is present.
   * @param {Record<string, string>|null|undefined} scene
   * @param {{ scenarioDir?: string }} [options]
   * @returns {boolean}
   */
  speakSceneIfEnabled(scene, { scenarioDir = '' } = {}) {
    if (!this.enabled || !scene || !(scene.text || '').trim()) {
      this.stop();
      return false;
    }
    return this.speakScene(scene, { force: false, scenarioDir });
  }
}
