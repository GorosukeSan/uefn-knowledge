# ナレッジ目次（日本語）

UEFN と Verse の問題解決ノート。1 ファイル 1 トピックで、各カテゴリの `_Index.md` に 1 行要約つきの一覧がある。キーワードで探すときはリポジトリ直下の `search.html` を開く。

## 読み方
1. 下の「作業別の入口」か、カテゴリの `_Index.md` からページを選ぶ。
2. ページ冒頭の `要約` と `対象`（確かめた UEFN のバージョン）を読む。使っている UEFN がそれより新しければ、API の名前と宣言を手元の digest で確かめる。
3. ページの書き方の決まりは [CONVENTIONS.ja.md](../../CONVENTIONS.ja.md)。

## 作業別の入口
| 作業・症状 | 最初に読む |
|---|---|
| そのまま使えるサンプルがほしい | [06 サンプル集](uefn/06_Samples/_Index.md) |
| Verse を書く（全般） | [Verseコーディング規約](uefn/01_VerseLanguage/CodingConventions.md) → [失敗コンテキストでのロールバック](uefn/01_VerseLanguage/FailableRollback.md) → [エフェクト指定子とno_rollback](uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md) → [並行処理の規則](uefn/01_VerseLanguage/ConcurrencyRules.md) |
| コンパイルエラーの番号から原因を知る | [コンパイルエラー番号と回避策](uefn/01_VerseLanguage/CompileErrorCodes.md) |
| ログに出たエラーの文から原因を知る | [エラーログを見る場所と、ログの文から探す一覧](uefn/05_Tooling_AIWorkflow/ErrorLogIndex.md) |
| エラーは出ないのに思ったとおりに動かない | [実行時の症状から引く早見表](uefn/01_VerseLanguage/RuntimeSymptoms.md) |
| 「成功が返るのに値や位置が変わらない」 | [失敗コンテキストでのロールバック](uefn/01_VerseLanguage/FailableRollback.md) |
| 消費と付与を「全部成功か全部取り消し」にしたい | [トランザクションによる一括更新](uefn/01_VerseLanguage/AtomicTransactions.md) |
| イベント・サブスクライブ・タスクの終わらせ方 | [eventとtaskの意味](uefn/01_VerseLanguage/EventAndTaskSemantics.md) → [Subscribeのcancelable管理](uefn/01_VerseLanguage/SubscriptionLifecycle.md) → [race / sync / branchの使い方とハマりどころ](uefn/01_VerseLanguage/RaceSyncBranch.md) |
| セーブデータ（永続化）を設計する | [セーブデータ（persistable）の読み書きとスキーマ変更](uefn/01_VerseLanguage/SaveDataPatterns.md) → [persistable型の要件とスキーマ変更の規則](uefn/01_VerseLanguage/PersistableTypeRules.md) → [weak_mapのキー選び](uefn/01_VerseLanguage/WeakMapScopes.md) |
| 公開済みの島のコードを変える | [公開後の互換性の規則](uefn/01_VerseLanguage/PublishCompatibilityRules.md) |
| 古いバージョンのコードを新しい UEFN に移す | [UEFNバージョン更新時のVerse API移行](uefn/01_VerseLanguage/VersionMigration.md) |
| entity / component の組み方を決める | [componentのライフサイクル](uefn/02_SceneGraphDesign/ComponentLifecycle.md) → [同じ基底のcomponentを1つのentityに複数付けるとき](uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md) → [scene_eventのルーティング](uefn/02_SceneGraphDesign/SceneEventRouting.md) |
| 1 つの API の使いどころ・失敗する条件・動きを調べる | [Verse API リファレンス](verse-api/README.md) |

## カテゴリ
| カテゴリ | 内容 | 状態 |
|---|---|---|
| [01 Verse 言語](uefn/01_VerseLanguage/_Index.md) | 失敗コンテキストとロールバック、エフェクト指定子、並行処理、イベント、永続化、型の設計、コンパイルエラー番号、新しいバージョンへの移行 | 公開 |
| [02 Scene Graph の設計](uefn/02_SceneGraphDesign/_Index.md) | entity / component の構成、ライフサイクル、イベントの送受信、実行時の生成 | 公開 |
| [03 UI・演出](uefn/03_UI_Presentation/_Index.md) | UMG、HUD、入力、カメラ、オーディオ、VFX | 公開 |
| [04 ゲームプレイ・プラットフォーム](uefn/04_Gameplay_Platform/_Index.md) | デバイス、参加・退出・ラウンド、チーム、アイテム、公開 | 公開 |
| [05 ツール・AI との協働](uefn/05_Tooling_AIWorkflow/_Index.md) | UEFN の MCP・Python、PCG、ビルドと保存を安全に行う手順 | 公開 |
| [06 サンプル集](uefn/06_Samples/_Index.md) | コピーして 1 ファイルとして使える Verse | 公開 |
| [Verse API リファレンス](verse-api/README.md) | 型ごとの使いどころと使い方、注意点、宣言、UEFN での動き | 公開 |
| [Verse の文法](verse-language/_Index.md) | 型・構文・指定子を 1 つずつ（書き方、決まり、サンプル、よくある間違い） | 公開 |
| [UE6: Scene Graph](ue6/SceneGraph/_Index.md)・[UEFN と共通の機能](ue6/Features/_Index.md)・[プラグイン](ue6/Plugins/_Index.md) | UE6 開発版の使い方と仕組み（UEFN で同じになるとは限らない） | 公開 |
