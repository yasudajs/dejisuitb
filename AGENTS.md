# AGENTS.md — 「スマホのもしも帖」プログラム構成・開発規約

このドキュメントは、本リポジトリで開発を行うメンバーおよび AI エージェントが、プログラム構成・ファイル配置・編集ルールを統一するための規約です。

---

## 1. プロジェクト概要・基本方針

- **対象アプリ**: [企画書 (`docs/project_plan.md`)](./docs/project_plan.md) に基づく「スマホのもしも帖（プロトタイプ）」
  - 柱①: 初心者向け疑似体験ゲーム（サウンドノベル）
  - 柱②: 三現主義ナレッジデータベース
- **技術構成**: **ビルド工程・フレームワークなしの静的構成**（HTML / CSS / Vanilla JavaScript ES Modules ＋ CSV データ駆動）
  - npm パッケージやバンドラ（Vite / Webpack 等）は導入せず、GitHub Pages（`main` ブランチ `/` ルート公開）でそのまま動作する構成を維持すること。
- **パス規約**:
  - すべての HTML・JS・CSS からのアセットおよび CSV 参照は **`./` 始まりの相対パス** を使用する（GitHub Pages のサブパス公開で壊れないようにするため）。
  - **ルート直下に `public/` フォルダは置かない**。全話共通の公開アセットは `data/public/` 配下に配置する。

---

## 2. ディレクトリ・ファイル構成

```text
dejisuitb/
├── AGENTS.md                         # 本ファイル（プログラム構成・チーム統一規約）
├── README.md                         # プロジェクト概要・ローカル確認・公開手順
├── index.html                        # アプリ本体（タイトル画面・各ビューのコンテナ）
├── images/
│   └── title-cover.jpg               # タイトル画面カバー画像
├── css/
│   └── style.css                     # 高齢者・初心者向けUIスタイル（高コントラスト・大きめボタン等）
├── js/
│   ├── app.js                        # エントリポイント・画面遷移・CSV初期ロード・達成状況保存
│   ├── csvParser.js                  # RFC4180準拠CSVパーサー・fetchローダー
│   ├── novelEngine.js                # サウンドノベル進行・画像表示・SMS違和感探索・選択肢/結果演出
│   ├── speechPlayer.js               # 事前生成WAV再生およびWeb Speech API読み上げ・効果音(Web Audio)
│   └── knowledgeDb.js                # 三現主義ナレッジDB画面（4レイヤー集計・検索・フィルタ）
├── data/
│   ├── episodes.csv                  # 全15話の一覧・ステータス(playable/dummy)・scenario.csv参照先
│   ├── knowledge_db.csv              # 柱②ナレッジデータ（4レイヤー）
│   ├── public/
│   │   └── sounds/                   # 全話共通のシステム音声（WAV）
│   │       ├── amai.wav              # 罠選択時（「甘い！そこが罠じゃ！」）
│   │       ├── appare.wav            # 称賛（「あっぱれ！」）
│   │       ├── gomeitou.wav          # 称賛（「ご名答！」）
│   │       └── omigoto.wav           # 称賛（「お見事！」）
│   └── scenarios/
│       ├── 01/                       # 第1話（公開中：scenario.csv / 画像 / 各シーンWAV / perfect_clear.wav）
│       ├── 05/                       # 第5話（公開中：scenario.csv / 画像 / 各シーンWAV / perfect_clear_ep5*.wav）
│       ├── 10/                       # 第10話（公開中：scenario.csv / 画像 / 各シーンWAV / perfect_clear_ep10.wav）
│       └── 02/ 〜 04/, 06/ 〜 09/, 11/ 〜 15/
│                                     # 各話の作業フォルダ（scenario.csv テンプレート）
└── docs/
    └── project_plan.md               # サービス企画書
```

---

## 3. JS モジュール責務（`js/`）

各ファイルの責務を混ぜず、以下の境界に従って変更すること。

| ファイル | 主な責務 |
| :--- | :--- |
| `js/app.js` | 初期ロード（`episodes.csv`, `knowledge_db.csv`）、ビュー切り替え（`title` / `episodes` / `novel` / `db`）、エピソード一覧描画、サムネイル定義（`tileMediaByEpisode`）、`localStorage` への達成状況保存（キー: `moshimo_episode_achievements_v1`）。 |
| `js/csvParser.js` | UTF-8 BOM 除去やクォート内改行に対応する `parseCSV` と `loadCSV`。外部ライブラリに依存しない。 |
| `js/novelEngine.js` | `NovelEngine` クラス。`scenario.csv` を読み込み、`narration` / `dialogue` / `sms` / `choice` / `result` シーンを描画・進行する。`resolveSceneImage(scenarioDir, imageField)` による画像解決、違和感トークン `[[表示文字|解説文]]` の解析、報酬ギミック・パーフェクトクリア演出・共通称賛/罠音声（`./data/public/sounds/*.wav`）および各話パーフェクトクリア音声（`./data/scenarios/<NN>/perfect_clear*.wav`）の再生制御を担当する。 |
| `js/speechPlayer.js` | `SpeechPlayer` クラス。`getSceneAudioUrl(scene, scenarioDir)` によりシーン音声 URL を解決して `.wav` を再生し、未生成・再生失敗時は Web Speech API（`speechSynthesis`）へ自動フォールバックする。また Web Audio API による効果音（`playSfx`）を担当する。 |
| `js/knowledgeDb.js` | `KnowledgeDbView` クラス。4レイヤー（`操作・UI上の躓き` / `心理的・感情的抵抗` / `トラブル・詐欺遭遇リスク` / `生活関心・回想`）の集計・エピソード別/キーワード検索フィルタ・詳細カード表示を担当する。 |

---

## 4. データ・アセット配置ルール（チーム統一規約）

1. **1話1フォルダ原則（各話専用ファイル）**
   - 特定の話数に属するファイル（`scenario.csv`、場面イラスト `.jpg`/`.png`、一覧用サムネイル `tile_summary.jpg`、シーン別読み上げ音声 `.wav`、その話専用のパーフェクトクリア音声 `.wav`）は、**すべて `data/scenarios/<2桁話数>/`（`01`〜`15`）にまとめる**。
2. **全話共通アセット（`data/public/`）**
   - 複数話で共有する音声ファイル（称賛・罠フレーズなど）は **`data/public/sounds/`** に配置する。
   - エピソード固有の `.wav` ファイルを `data/public/sounds/` に置かないこと。
3. **CSV 内のファイル指定ルール**
   - `scenario.csv` の `image` 列（およびオプションの `audio_file` 列）には、原則として**同フォルダ内のファイル名のみ**を記載する（例: `ep1_01.jpg`）。
   - フルパスや `./` なしの相対ファイル名は、`NovelEngine` の `resolveSceneImage(scenarioDir, ...)` および `SpeechPlayer.getSceneAudioUrl(scene, scenarioDir)` によって `this.state.scenarioDir`（例: `./data/scenarios/01/`）基準に解決される。
4. **`scene_id` と音声ファイル名の命名規則**
   - `scene_id` は `ep<話数>_<識別子>`（例: `ep1_01`, `ep5_9110_1`, `ep10_end_best`）で統一する。
   - 事前生成 WAV ファイル名は `<scene_id>.wav` とし、`data/scenarios/<2桁話数>/<scene_id>.wav` に配置する。
   - `SpeechPlayer.getSceneAudioUrl(scene, scenarioDir)` は、`scenarioDir` が渡された場合はそのフォルダを優先し、未指定の場合でも `scene_id` の `ep(\d+)_` から `./data/scenarios/<2桁話数>/` を補完する。

---

## 5. 新しい話数・シナリオ・音声を追加する手順

1. **シナリオ作成**: 担当話数の `data/scenarios/<NN>/scenario.csv` を UTF-8 CSV で編集する。
   - `scene_type`: `narration` / `dialogue` / `sms` / `choice` / `result`
   - `sms` の違和感箇所は `[[表示文字|解説文]]` で囲む。
2. **画像・音声の配置**: 場面イラストとシーン音声（`<scene_id>.wav`）、必要なら `tile_summary.jpg` を同じ `data/scenarios/<NN>/` フォルダに配置する。
3. **事前生成 WAV の有効化**:
   - `js/speechPlayer.js` の `PREGENERATED_SCENE_IDS` に該当 `scene_id` を追加する（または `scenario.csv` に `audio_file` 列を設けてファイル名を指定する）。
   - `js/novelEngine.js` から `speechPlayer.speakScene` / `speakSceneIfEnabled` を呼ぶ際は、必ず `{ scenarioDir: this.state?.scenarioDir }` を渡す。
4. **一覧サムネイル・特殊演出（必要な場合のみ）**:
   - 一覧カードに専用サムネイルを表示する場合は `js/app.js` の `tileMediaByEpisode` にエントリを追加する。
   - 話数固有の報酬ギミックやパーフェクトクリア音声を追加する場合は `js/novelEngine.js` を更新し、音声ファイル自体は `data/scenarios/<NN>/` に配置する。
5. **公開切り替え**:
   - 完成したら `data/episodes.csv` の該当行の `status` 列を `dummy` から `playable` に変更する。

---

## 6. 作業時・テスト時の確認ルール

- **ブランチ・PR（プルリクエスト）運用の原則**:
  - 修正作業をするときは、`main` を最新化（`git pull origin main`）したうえで作業ブランチを作成して作業する。
  - **基本フロー（PR運用・推奨）**: 作業完了後は作業ブランチをリモートへプッシュし、GitHub 上で `main` 向けの Pull Request（PR）を作成して差分確認・レビュー後にマージする。マージ完了後はリモート・ローカル双方の作業ブランチを削除する。
  - **軽微な修正・単独作業でローカルマージする場合**: マージ前に `git pull origin main` で最新化し、ローカルで `main` にマージ・プッシュしたうえで作業ブランチを削除する。
- **コミットメッセージの規約**: コミットメッセージは日本語で簡潔に書く。
- **複数人分担の原則**: 自分の担当話数以外の `data/scenarios/<NN>/` フォルダは、共通仕様変更でない限り変更しない。
- **ローカル動作確認**: ES Modules の `fetch()` を使用しているため、`file://` 直開きではなくローカル HTTP サーバー経由で確認する。
  ```bash
  python -m http.server 8000
  ```
- **JS・アセット整合性チェック**: JS やアセット配置を変更した際は、以下を確認する。
  - `node --check js/app.js js/csvParser.js js/novelEngine.js js/speechPlayer.js js/knowledgeDb.js` で構文エラーがないこと。
  - `js/novelEngine.js`・`js/speechPlayer.js`・`js/app.js` および `scenario.csv` が参照する画像・`.wav` ファイルがすべて実在すること。
  - ルート直下に `public/` ディレクトリが存在しないこと。
