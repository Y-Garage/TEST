# あさいちタロット

1日1枚、不安を整える朝の習慣。無料タロット診断 → note月刊ジャーナル（980円）への導線を持つ静的Webアプリ。

ビルド不要の静的サイト（HTML/CSS/JS）なので、Vercelにそのまま置くだけで動きます。

## 構成

```
asaichi-tarot/
├── index.html          … アプリ本体
├── css/style.css       … スタイル（夜明けコンセプト）
├── js/cards.js         … 大アルカナ22枚のリーディングデータ
├── js/app.js           … ロジック＋設定（CONFIG）
├── img/og.png          … OGP画像（Xシェア時に表示）
└── docs/
    ├── tone_rubric.md  … コンテンツ品質基準
    └── x_templates.md  … X投稿テンプレート
```

## デプロイ手順（初回のみ）

Claude Codeを開いて、以下をそのまま貼り付けてください。

```
このフォルダ（asaichi-tarot）を新しいGitHubリポジトリ「asaichi-tarot」として
公開リポジトリで作成してプッシュして。その後の手順も教えて。
```

プッシュ後にやること（手動・5分）:

1. https://vercel.com/new を開く → 「asaichi-tarot」リポジトリをImport
2. 設定は何も変えずに Deploy（静的サイトなのでビルド設定不要）
3. 発行されたURL（例: `https://asaichi-tarot.vercel.app`）を確認

## デプロイ後に必ずやる設定（1回）

`js/app.js` の先頭にある `CONFIG` を書き換えます。

| 項目 | 内容 |
|------|------|
| `siteUrl` | Vercelで発行された実際のURL |
| `noteUrl` | 今月号のnote記事URL |
| `journalName` | 「月刊タロットジャーナル ◯月号」 |
| `xAccount` | 運営用Xアカウント（任意） |

`index.html` 内のOGP用URL（`og:url` と `og:image` の2箇所）も実際のURLに書き換えてください。

書き換えたらcommit & pushすれば、Vercelが自動で再デプロイします。

## 月次運用（毎月1回、月末に）

1. 新しい月刊ジャーナルをnoteに有料記事（980円）として公開
2. `CONFIG` の `noteUrl` と `journalName` を新しい号に更新してpush
3. X投稿の予約セット（docs/x_templates.md 参照）

## 動作確認のコツ

- 1日1枚制限があるため、テスト時は `?debug=1` を付けてアクセスすると
  その日の記録がリセットされます（例: `https://…vercel.app/?debug=1`）
- ローカル確認は `index.html` をブラウザで開くだけでOK

## 今後の拡張候補（優先順）

1. Vercel Analyticsの有効化（ダッシュボードでワンクリック）→ アクセス数計測
2. カードごとのOGP画像出し分け（シェアの見栄え向上）
3. 小アルカナ56枚の追加（78枚化）
4. 英語版 + Etsy展開
