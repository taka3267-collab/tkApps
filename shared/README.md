# おすすめアプリ（全アプリ共通）

各アプリの「おすすめアプリ」欄は、このフォルダの `recommended-apps.json` を見て表示されます。
**アプリを更新しなくても、ここを書き換えるだけで内容・並び順・アイコンを変えられます。**

## 管理ページ

https://taka3267-collab.github.io/tkApps/admin/recommended-apps.html

フォーム操作だけで編集できます。初回に ⚙︎ から GitHub のアクセストークンを登録してください。

- トークンは GitHub → Settings → Developer settings → Personal access tokens →
  **Fine-grained tokens** で作成し、リポジトリは **tkApps のみ**、権限は **Contents: Read and write** にする
- トークンはブラウザ（localStorage）にだけ保存され、GitHub 以外には送信されない
- 「公開する」でこのリポジトリに直接コミットされる。各アプリには数分以内に反映される

## ファイルの構成

```jsonc
{
  "catalog": {           // アプリの情報。1か所にまとめる
    "bookdeck": {
      "appStoreId": "6811623217",
      "icon": "icons/bookdeck.png",
      "localizations": { "ja": { "title": "…", "detail": "…" }, "en": { … } }
    }
  },
  "placements": {        // どのアプリに、どれを、どの順で出すか（キーは Bundle ID）
    "default":        ["diary", "bookdeck", "quicknote", "focuscamera"],
    "com.taka.diary": ["bookdeck", "quicknote", "focuscamera"]
  },
  "bundleToApp": {       // Bundle ID → catalog の ID（自分自身を表示しないために使う）
    "com.taka.diary": "diary"
  },
  "targetNames": {       // catalog に情報が無いアプリを、管理ページの一覧で名前表示するため
    "com.tkapps.friendTalk": "友達トーク"
  }
}
```

- `placements` に無いアプリには `default` が使われる
- 配列の途中に `"--more--"` を入れると、**そこから下は「開発者のほかのアプリ」を押すまで隠れる**
  （管理ページの「『開発者のほかのアプリ』の区切りを入れる」で追加・移動できる）
- 言語は `ja` / `en` / `ko` / `zh-Hans`。足りない言語は 英語 → 日本語 の順で代用される
- アイコンは `icons/` に 256×256 の PNG（管理ページからアップロードすると自動で変換される）

## アプリ側の実装

- 日記アプリ: `Diary/Services/RecommendedAppsService.swift`（最初の実装）
- 他のアプリに入れるときのひな形と手順: **[`reference/README.md`](reference/README.md)**
- 6時間に1回だけ取得し、結果は端末内にキャッシュする
- 取得できないときは「前回の内容 → アプリ内蔵の既定値」の順に落ちるので、表示が消えることはない
- 送信する情報は無し（静的ファイルへの GET のみ）

## 対応しているアプリ

いまこの仕組みを読んでいるのは **日記（com.taka.diary）**、
**ブックデッキ（com.taka.Libroa）**、**おでかけ日記 - トリッパシー（com.taka.Trippacy、1.0.2 から）**、
**友達トーク（com.tkapps.friendTalk、1.2.4 から）** です。

**ゲームデッキ（com.taka.GameDeck）も実装済みで、次のビルドの公開から反映されます。**

**子どもアルバム日記 - せいくらべ（com.taka3267.seikurabe）も実装済みで、リニューアル版の公開から反映されます。**
内蔵の既定値は無し（初回の通信までは何も出ない）。

**ベビーマップ（com.taka.BabyMap）も実装済みで、1.1.0 の次のバージョンの公開から反映されます。**
内蔵の既定値は せいくらべ / えほんログ / おでかけ日記 の3件。
内蔵の既定値は アニメデッキ / コミックデッキ / ブックデッキ の3件。

**アニメデッキ（com.taka.AnimeDeck）も実装済みで、1.0.1 の次のバージョンの公開から反映されます。**
内蔵の既定値は ブックデッキ / ゲームデッキ の2件。

**えほんログ（com.taka.EhonLog）も実装済みで、1.1.0 の公開から反映されます。**
内蔵の既定値は ブックデッキ の1件。

### 子供向けのアプリには友達トークを出さない

見知らぬ人との雑談チャットなので、子供自身が触る・子育て中に使うアプリの placements からは外してある。
対象は **えほんログ / でんしゃあそび / せいくらべ / ベビーマップ / すくすく積立**。
これらに友達トークを足し直さないこと（管理ページで並べ替えるときも同じ）。

**友達トーク（com.tkapps.friendTalk）は 1.2.4（2026-11-17 公開）から反映されています。**
Flutter 製なのでクライアントは
`friend-talk-ios/lib/services/recommended_apps_service.dart` に Dart 移植してあります。

**すくすく積立（com.taka.SukusukuTsumitate）は 1.0.0（2026-12 公開）から反映されています。**
App Store ID 6841093681 で catalog にも登録済み（`sukusuku`）。他のアプリからも出ます。
日本のこどもNISA が前提で、アプリ自体も日本語のみなので、catalog の文言は `ja` だけ。
足りない言語は `ja` が代用されるので、英語・韓国語・簡体字でも日本語のまま出る。
内蔵の既定値は 投資比較 / せいくらべ / えほんログ の3件。

**投資比較（com.tkapps.tsumitatehikaku）も実装済みで、1.4.1 の公開から反映されます。**
iOS 16 対応のため、クライアントは `@Observable` ではなく `ObservableObject` に書き換えてある。
内蔵の既定値は 電卓 / 燃費記録 / クイックノート の3件。

**メモ - クイックノート（com.taka.memo）も実装済みで、1.0.3 の公開から反映されます。**
内蔵の既定値は 日記 / ブックデッキ / 電卓 の3件。
公開したら `SUPPORTED` とこのリストに `com.taka.memo` を足してください。

**DotLuma（com.taka.DotLuma）も実装済みで、1.0.1 の公開から反映されます。**
設定画面が無いため、メイン画面の「…」メニューの「おすすめアプリ」から開きます。
公開したら `SUPPORTED` とこのリストに `com.taka.DotLuma` を足してください。

**電卓 - 写真が背景になる電卓（com.taka.calculator）も実装済みで、1.1.6 の公開から反映されます。**
設定画面の「他のアプリ」欄（固定の2件）を置き換える形で入れました。
内蔵の既定値は 投資比較 / 日記 の2件で、アイコンは従来の同梱画像をそのまま使っています。
公開したら `SUPPORTED` とこのリストに `com.taka.calculator` を足してください。
先に `SUPPORTED` に足すと、管理ページの「まだ対応していません」の注意が出なくなり、
反映されないのに設定できてしまうので、公開してから足してください。
`placements` には他のアプリも登録してあるので先に設定しておけますが、
各アプリが `recommended-apps.json` を読むようになるまで反映されません。
（管理ページでも、未対応のアプリを選ぶとその旨が表示されます）

対応させる手順は [`reference/README.md`](reference/README.md) にまとめてあります。
`reference/RecommendedAppsService.swift` をコピーして冒頭の設定だけ直し、
管理ページの `SUPPORTED` にその Bundle ID を足して、このリストを更新してください。

**集中カメラ（com.taka.focuscamera）も実装済みで、1.0.3 の公開から反映されます。**
内蔵の既定値は クイックノート / 日記 / 電卓 の3件。アプリ内の言語設定（設定 > 言語）に合わせて表示します。
公開したら `SUPPORTED` とこのリストに `com.taka.focuscamera` を足してください。
