# 推しメン診断 ✦ Straight Angeli（非公式ファン診断）

スマホで遊べる、8問の推しメン診断サイトです。HTML / CSS / JavaScript だけで動くので、ビルド不要でそのまま GitHub Pages に公開できます。

## 公開手順（GitHub Pages）

1. GitHub で新しいリポジトリを作成（例: `oshi-shindan`、Public）
2. このフォルダの中身をすべてリポジトリのルートにアップロード（`index.html` が一番上の階層に来るように）
3. リポジトリの **Settings → Pages** を開く
4. **Build and deployment** の Source を `Deploy from a branch` にし、Branch を `main` / `/ (root)` にして **Save**
5. 1〜2分後、`https://<ユーザー名>.github.io/<リポジトリ名>/` で公開されます

### コマンドで行う場合
```bash
cd oshi-shindan
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/<ユーザー名>/<リポジトリ名>.git
git push -u origin main
```

## ファイル構成
```
index.html      ページ本体（タイトル・OGPなどはここ）
css/style.css   デザイン（色は先頭の :root で変更できます）
js/app.js       質問・メンバー・診断ロジック
.nojekyll       GitHub Pages 用の設定（そのまま置いてください）
```

## カスタマイズ
- 質問や選択肢: `js/app.js` の `Q`
- メンバー名・色・結果の文章: `js/app.js` の `M`
- 色味: `css/style.css` 冒頭の `--pink` `--lav` `--sky` など
- 共有時の画像（OGP）を出したい場合は、`og:image` に画像のフルURLを追加してください

## 注意
- 非公式のファンメイド作品です。公式の写真・ロゴ・画像は使用していません。
- 公開する際は、アーティスト・事務所のガイドラインや著作権・肖像権に配慮してください。
