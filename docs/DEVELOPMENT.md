# ローカル開発・動作確認ガイド（DEVELOPMENT.md）

「スマホのもしも帖」を修正したあと、自分の PC 上でローカルサーバーを起動して動作確認するための手順書です。

---

## 1. 前提（なぜローカル HTTP サーバーが必要か）

本アプリはビルド工程なしの静的構成（HTML / CSS / Vanilla JavaScript ES Modules ＋ CSV）ですが、ブラウザのセキュリティ制限により `index.html` を直接開く（`file://`）と `fetch()` による CSV 読み込みが動作しません。

そのため、動作確認は**必ずローカル HTTP サーバー経由**で行ってください。

---

## 2. ローカルサーバーの起動方法（Windows / PowerShell）

まず、PowerShell を開いてリポジトリのルートフォルダへ移動します。

```powershell
cd d:\antigravity\dejisuitb
```

### 方法 A：Node.js を使う（今回実施した方法・Python 不要）

追加パッケージ（`npm install` 等）は一切不要です。Node.js 標準モジュールのみで静的ファイルサーバーを起動します。以下のコマンドをそのまま PowerShell に貼り付けて実行してください。

```powershell
node -e "
const http = require('http');
const fs = require('fs');
const path = require('path');
const root = process.cwd();
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.csv': 'text/csv; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
};
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  let filePath = path.join(root, urlPath === '/' ? 'index.html' : urlPath);
  if (!filePath.startsWith(root)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, stat) => {
    if (!err && stat.isDirectory()) filePath = path.join(filePath, 'index.html');
    fs.readFile(filePath, (err2, data) => {
      if (err2) { res.writeHead(404); return res.end('Not Found'); }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      res.end(data);
    });
  });
});
server.listen(8000, '127.0.0.1', () => console.log('Listening on http://localhost:8000/'));
"
```

成功すると `Listening on http://localhost:8000/` と表示され、サーバーが起動した状態になります（このウィンドウは閉じずに開いたままにしておきます）。

### 方法 B：Python 3 を使う（Python がインストールされている環境向け）

Python 3 が利用できる場合は、以下のいずれかでも起動できます。

```powershell
python -m http.server 8000
```

または：

```powershell
py -m http.server 8000
```

---

## 3. ブラウザでのアクセスと動作確認手順

1. ブラウザを開き、以下の URL にアクセスします。
   - **http://localhost:8000/**
2. 修正内容に応じて以下を確認します。
   - **エピソード一覧画面**: 追加・修正した話数のサムネイル画像（`tile_summary.jpg`）が正しく表示されること
   - **ストーリー体験画面**: 各シーンのイラスト表示、SMS 違和感探索のタップ判定、選択肢分岐、エンディング画面まで問題なく進行できること
3. ファイルを編集したのに古い表示が残る場合は、ブラウザでスーパーリロード（`Ctrl + F5` または `Ctrl + Shift + R`）を行ってください。

---

## 4. サーバーの停止方法

動作確認が終わったら、サーバーを起動した PowerShell ウィンドウで **`Ctrl + C`** を押して停止します。

---

## 5. 修正後のコマンドライン事前チェック（推奨）

コミットやプッシュの前に、以下を実行して構文エラーや不要ファイルがないか確認しておくと安全です。

```powershell
# JS ファイルの構文チェック
node --check js/app.js js/csvParser.js js/novelEngine.js js/speechPlayer.js js/knowledgeDb.js

# 変更ファイル確認（ルート直下に public/ フォルダが作られていないことも確認）
git status -sb
```

---

## 6. よくあるトラブルと対処

- **`python` / `py` を実行するとエラーになる、または Microsoft Store が開く**
  - Python が未導入、または Windows のアプリ実行エイリアスが有効になっています。**方法 A（Node.js）** を使用してください。
- **`Error: listen EADDRINUSE: address already in use 127.0.0.1:8000` が出る**
  - すでにポート `8000` で別のサーバーが起動しています。既存のサーバーを `Ctrl + C` で止めるか、コマンド末尾の `8000` を `8080` などに変更して `http://localhost:8080/` にアクセスしてください。
