# UEFN / Verse 実践ノート

[English](README.md) | 日本語

**UEFN（Unreal Editor for Fortnite）** と **Verse** 言語で「何が起きるか・なぜか・どう直すか」をまとめた問題解決ノート。すべてのページが日本語と英語の両方で書かれ、どの UEFN の版で確かめたか・どこまで確かかを明記している。

> これは**非公式**のプロジェクトで、Epic Games とは関係がなく、承認も受けていない。Verse・Unreal Engine・UEFN・Fortnite は Epic Games の商標または財産。内容は作者の環境で確かめたもので、UEFN のアップデートで変わることがある。

## 探し方

| したいこと | 開くもの |
|---|---|
| キーワード・エラー番号・API 名で探す（多少の打ち間違い・表記ゆれも拾う。結果はタイトルだけ・見出しまで・関数の名前だけや、完全一致に絞れる） | [knowledge.gorosuke.net](https://knowledge.gorosuke.net/)、または**オフライン版 zip**（展開して `index.html` をダブルクリック。サーバーもネットも不要）。clone した場合、`search.html` でノウハウはオフラインで探せる。Verse API のページを開くには `python -m http.server` が要る |
| 分野から辿る | [knowledge/ja/README.md](knowledge/ja/README.md)（English: [knowledge/en/README.md](knowledge/en/README.md)） |
| ページの形と書き方 | [CONVENTIONS.ja.md](CONVENTIONS.ja.md) |
| AI に解決を手伝わせる | [AI で使う](#ai-で使う)（Claude Code のプラグイン、claude.ai の Skill、ほかのエージェントには [AGENTS.md](AGENTS.md)） |

## 中身

| 場所 | 内容 | 状態 |
|---|---|---|
| `knowledge/*/uefn/01_VerseLanguage` | Verse 言語: 失敗コンテキストとロールバック、エフェクト指定子、並行処理、イベント、永続化、型設計、コンパイルエラー番号、版の移行 | 公開 |
| `knowledge/*/uefn/02_SceneGraphDesign` | Scene Graph の設計: entity / component の構成、ライフサイクル、イベント配送、実行時の生成 | 公開 |
| `knowledge/*/uefn/03_UI_Presentation` | UI と演出: UMG、Verse だけの UI、入力、カメラ、アニメ、音、VFX・画質 | 公開 |
| `knowledge/*/uefn/04_Gameplay_Platform` | ゲームプレイとプラットフォーム: プレイヤーとラウンド、ヘルス、アイテム、デバイス、NPC、セーブ、公開、版の移行 | 公開 |
| `knowledge/*/uefn/05_Tooling_AIWorkflow` | ツールと AI との作業: UEFN の MCP、Python によるエディタ自動化、ビルド・保存・リビジョン管理の安全手順、AI との協働 | 公開 |
| `knowledge/*/uefn/06_Samples` | サンプル集: コピーして使える Verse（移動、コインとアイテム、ゲームの流れ、仕掛け、HUD、使い回せる部品） | 公開 |
| `knowledge/*/verse-language` | Verse の文法: 型・構文・指定子ごとに 1 ページ | 公開 |
| `knowledge/*/ue6` | UE6 開発版: Scene Graph、PCG、Dataflow、プラグイン | 公開 |
| `knowledge/*/verse-api` | Verse API リファレンス: 型ごとに 1 ページ。説明の多い関数は別ページ（使いどころ・使い方・注意点・宣言・UEFN での動き） | 公開 |
| `knowledge/*/uefn-reference` | マテリアルのノード・Niagara のモジュール（1 つ 1 ページ） | 準備中 |

## AI で使う

- **Claude Code**（このページを検索して引用する Skill 入りのプラグイン）:
  ```
  /plugin marketplace add GorosukeSan/uefn-knowledge
  /plugin install uefn-knowledge@uefn-knowledge
  ```
- **claude.ai / Claude Desktop**: [uefn-knowledge-skill-ja.zip](https://knowledge.gorosuke.net/downloads/uefn-knowledge-skill-ja.zip)（英語版は `-en`）を取り、設定 → 機能 → Skills からアップロードする。
- **ほかのエージェント**: リポジトリを clone して [AGENTS.md](AGENTS.md) を読ませる。`python tools/search.py --lang ja "失敗 ロールバック"`（`--api`、`--in title`、`--exact`、`--json` も可）で、Python の標準ライブラリだけでページのパスを順位つきで返す。

## フォルダの構成

```
README.md / README.ja.md      このファイル
AGENTS.md                      AI エージェント向けの読み方
CONVENTIONS.md / .ja.md        ページの形と書き方
search.html + search-index.js  オフラインで動く検索画面（索引は生成物）
search-index-api.js            Verse API リファレンス用の軽い索引（ページは開いたときに読み込む）
knowledge/ja/…  knowledge/en/… 本文（両言語で同じパス）
tools/build_index.py           search-index.js と search-index-api.js を作り直す
tools/check_docs.py            機械チェック（日英の対応・形・リンク）
tools/build_site.py            サイトを組み立てる。--zip でオフライン版 zip
tools/prerender.mjs            1 ページ 1 つの HTML・シェア用カード・サイトマップを書き出す（build_site.py が呼ぶ。Node が要る）
tools/unlisted-view.js         暗号にした限定公開のページをブラウザで開く（鍵はリンクの中だけにある）
tools/build_skill.py           claude.ai 用の Skill の zip を作る（言語ごと）
tools/search.py                コマンドラインの検索（人と AI 向け）
.claude-plugin/ + skills/      Claude Code のプラグインと Skill
.github/workflows/pages.yml    チェックと GitHub Pages への公開
```

## 更新するとき

```sh
python tools/build_index.py      # ページを直したら
python tools/check_docs.py       # コミット前にエラー 0 件
```

### 検索画面を GitHub Pages で公開する
`.github/workflows/pages.yml` が、`main` へのプッシュのたびに索引の作り直し・チェック・サイトの公開を行う（プルリクエストではチェックだけ）。最初に 1 回だけ、リポジトリの **Settings → Pages → Build and deployment → Source を「GitHub Actions」** にする。公開先は https://knowledge.gorosuke.net/ （独自ドメインは Settings → Pages → Custom domain と、DNS の CNAME `knowledge` → `gorosukesan.github.io`）。公開のときに、オフライン版 zip と Skill の zip も `downloads/` に置く。手元で作るには `python tools/build_site.py _site --zip dist/uefn-knowledge-offline.zip` と `python tools/build_skill.py dist`。共有したときに出る画像は、組み立てのときにページごとに作る。手元でも作るなら、最初に 1 回 `npm ci --ignore-scripts --prefix tools/og` を実行する（しないと分類の画像になる）。

版は `vA.B.C`（A: ページの削除・構成変更でリンクが切れる、B: ページの追加、C: 修正）。[CHANGELOG.md](CHANGELOG.md) を参照。

## ライセンス

[MIT](LICENSE)。コード例は自分の島やツールで自由に使ってよい。
