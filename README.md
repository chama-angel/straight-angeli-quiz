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

## ロゴ・アーティスト写真の入れ方
画像ファイルは同梱していません。次の名前で置くと自動で表示されます（無い場合は絵文字で代用表示されます）。
```
img/logo.png            スタート画面のロゴ（横長推奨）
img/members/nene.jpg    松元寧音
img/members/himari.jpg  織田ひまり
img/members/seira.jpg   相羽星良
img/members/arisa.jpg   吉田有梨沙
img/members/an.jpg      高嶋杏
img/members/aoi.jpg     大山蒼生
```
写真は縦長（3:4前後）が丸く切り抜かれて表示されます。

## おすすめ楽曲（MV）の追加
結果画面の「おすすめ楽曲はこちら」には、`js/app.js` 先頭付近の `MV` に入れた公式MVからランダムで1本が表示されます。
曲を増やすには、YouTubeのURL（`watch?v=` の後ろの文字列が動画ID）を使って `{t:'曲名',id:'動画ID'}` を追加してください。

## カスタマイズ
- 質問や選択肢: `js/app.js` の `Q`
- メンバーのプロフィール・結果の文章: `js/app.js` の `M`（プロフィールは公式サイト掲載の情報）
- 結果画面に「メンバー紹介」（性格・特徴など）を出したい場合: `M` の各メンバーの `d:''` に文章を入れると表示されます（空のままなら非表示）
- 色味: `css/style.css` 冒頭の `--pink` `--lav` `--sky` など
- 共有時の画像（OGP）を出したい場合は、`og:image` に画像のフルURLを追加してください

## 注意
- 非公式のファンメイド作品です。ロゴ・写真は各権利者のものです。
- 公開する際は、アーティスト・事務所のガイドラインや著作権・肖像権に配慮してください。
