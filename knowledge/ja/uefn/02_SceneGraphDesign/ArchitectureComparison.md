# Scene Graph プロジェクトのアーキテクチャ比較と共通設計原則

> 要約: Scene Graphで新しいプロジェクトを始めるけれど骨格をどうするか迷う、という人向けに、4つの方式の違いと共通する考え方をまとめました。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（各方式の比較は実際のプロジェクトの構成を読んだ上での整理。最後の実装比較の節だけ別に確かさを書く）

Scene Graph中心で書かれたUEFNプロジェクトをいくつか読んで、構成を方式A〜Dの4つに整理しました。新しいプロジェクトの骨格を決めるときに、まず見比べてみてください。

ジャンルも規模も違いますが、どれも`creative_device`を最小限にして、entity / component / scene_eventで組む方針は同じです。共通している部分は定番の設計、分かれている部分はどちらを取るかの話として読めます。

## 4つの方式の違い
| | 方式A | 方式B | 方式C | 方式D |
|---|---|---|---|---|
| 骨格 | 共通基盤モジュール（購読・cancelable・探索・Volume）を各機能が継承 | 共有層＋固有層の二層、System / Kit | Manager component群＋共通ライフサイクルinterface | 独立したSystem群、抽象基底＋Kit |
| プレイヤー管理 | ルート直下の管理componentが参加・退出・リスポーン・撃破を全体へSendDown。状態は文字列の状態ID集合 | 管理component → プレイヤーごとのslot entity → attachment → view entity | 管理componentが`[player]`コントローラーオブジェクト（状態enum・UI・購読・付属物・Disposed event）を持つ | ゾーン基底が出入りでプレイヤーを特定し、ゲームループが挑戦者を1人ずつ保持 |
| 進行制御 | プレイ1回 > シーケンス > ラウンドの3層。遷移はルートクラス、終端イベントは1本 | entityの木のステートマシン（sequence → node → transition → condition）＋起動・停止の合図 | 各Managerがラウンド開始で処理を始める。期間限定の処理は`race`と`defer` | 直下の子entityをOrder順に実行するStep方式、`race`と`defer` |
| 通知 | scene_event（全体はSimulationEntityから）＋公開eventを併設、消費禁止の規約 | 自entity・全体・プレイヤーslotへのscene_event。変化は見た目のcomponentが受ける | Managerの公開`event(tuple(player, id))`を購読（プラグイン型） | scene_eventのSendUp / SendDown、同じentityへの`Component.SendDown` |
| 参照・発見 | 祖先探索・ワールド探索の汎用関数。デバイスはタグ＋命名接頭辞 | ワールド探索（サービスロケーター）、子entityを設定データに使う | `@editable Manager:entity`とGetComponent、キャッシュ、タグ＋interfaceキャスト | タグ検索（entity・デバイス）、interfaceキャスト |
| 設定 | `@editable`・設定entity・JSON文字列の3つの口、`<castable>`キー | 入れ子の設定クラス、ツールチップ用Kit、`@editable_number`の範囲は必須 | `@editable`の多態配列、プレハブのoption | 配列を避けて、スカラーと子entity＋Order（MCPでの編集しやすさを重視） |

## 全方式に共通する考え方

### 1. 機能はcomponent、差分は派生の付け替え
どの方式も「抽象基底のcomponentが流れを持ち、派生が穴を埋める」形です。モードや種類の違いは`enum`を使わず、どの派生を付けるか、entityの木をどう組むかで表します（[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)）。

### 2. 送り手は受け手を知らない
通知はscene_eventのSendUp / SendDownか、公開eventで行います。受け手を足すたびに送り手を直さなくて済むようにするためです。

scene_eventは兄弟には届かないので、全体への通知はSimulationEntityから送ります。全体配信は消費しません（[SceneEventRouting](SceneEventRouting.md) / [SceneEventConsumption](SceneEventConsumption.md)）。

### 3. 1機能 = 1モジュール、依存は一方向
機能ごとにフォルダとmoduleを分けて、アクセス指定子で公開する範囲を絞ります。依存は、共通基盤から上の機能への一方向です（[SystemKitFolderConvention](SystemKitFolderConvention.md)）。

### 4. 寿命をはっきりさせて、後片付けは1か所に
購読のcancelableは寿命ごとに持ちます。そして`OnEndSimulation`、`defer`、終端イベントのどれかで必ず片付けます。

途中で打ち切る経路は`race`に集めます。後始末は`defer`か「必ず通る1本の終端」に置きましょう（[SubscriptionAndCancelables](SubscriptionAndCancelables.md) / [ComponentLifecycle](ComponentLifecycle.md) / [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md)）。

### 5. プレイヤーごとの状態は1か所に集める
状態IDの集合、slot entity、コントローラーオブジェクトと、形はバラバラです。それでも「プレイヤーごとの状態と退出時の掃除を1か所で持つ」点は同じです。

途中参加に備えて、今いるプレイヤーを先に処理してから購読します（[PerPlayerEntityPattern](PerPlayerEntityPattern.md) / [PlayerStateTags](PlayerStateTags.md)）。

### 6. 配置で組み替えられるようにする
子entityを設定データにする、Order付きの子entityを並べる、Actionを子に足すだけで増える、タグを付けるだけで対象に入る、といった形です。Verseを書き換えずに、エディターやMCPのレベル構成で組める範囲を広げます（[ChildEntitiesAsData](ChildEntitiesAsData.md) / [EventHubAndActionPlugins](EventHubAndActionPlugins.md) / [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)）。

### 7. 参照を持てない相手はタグとinterface
NPCの振る舞い、デバイス、いろいろな所をまとめて操作する処理は、参照で直接つなぎません。タグ検索とinterfaceキャストで、ゆるくつなぎます。

### 8. 「世界に1つ」の前提は書いておく
プレイヤー管理、レジストリ、グリッドなどは、世界に1つ置く前提で探します。クラス頭のコメントや設計ドキュメントに「世界に1つ必要」と書いておいてあげましょう（[ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)）。

## 分かれたところはどう選ぶか
| 論点 | 選択肢 | 判断の目安 |
|---|---|---|
| Managerの参照 | 探索関数（A, B, D） / `@editable`のentity参照（C） | MCPやAIで配置するなら探索関数。人が明示的に紐付けたいなら`@editable`（設定漏れの検知も併用） |
| 依存先の初期化待ち | 固定の`Sleep(0.1)`（Cの多く） / 1フレームの`Sleep(0.0)`（B, D） / 準備完了eventのAwait | 新しく作るならeventのAwait。Sleepは暫定の手段です |
| プレイヤー状態 | 文字列IDの集合（A） / 状態enum（C） / slot entity配下のview（B） | 複数の状態を同時に持つ、条件を宣言的に書くならID集合＋参照カウント。単純ならenum |
| 進行制御 | 3層のフック（A） / ノード木（B） / Step方式（D） | 一本道の段階ならStep、分岐やモード選択があるならノード木、ラウンド反復と複数アクションの組み合わせなら3層 |
| 多態の設定 | `@editable`の多態配列（C） / 子entity（B, D） / 1entityに1Action（A） | MCPで編集したいなら子entity。エディター専用なら多態配列でも大丈夫です |
| 子の順序 | 並び順（B） / `Order`フィールド（D） | `Order`を使い、Find系やGetEntitiesが返す順番には頼りません |
| `OnEndSimulation`への依存 | 予備の扱い（A） / 主な後始末（D） | 片方に頼らず、両方で何度呼ばれても大丈夫なように片付けます（[ComponentLifecycle](ComponentLifecycle.md)） |

## 追加・削除のしやすさを比べる
同じ題材を4つの実装案で1回ずつ書いて比べてみました。題材は「ラウンド制・プレイヤーごとのスコア・取ると消えるコイン・中にいると加点のゾーン・HUD」です。1回ずつの試算なので、行数や回数は目安にして、傾向だけ読んでください。

4つの案はこうなっています。

- Unity風: Manager + `@editable`参照 + 登録配列
- ECS風: データcomponent + ルートのシステム群
- System / Kit方式: Systemフォルダ + 基底とKit + ノード木の進行 + slot（上の方式Bと同じ作り）
- 独自: ゲームルートの台帳 + 祖先探索 + 準備完了event、機能 = フォルダ

| 観点 | Unity風 | ECS風 | System / Kit方式 | 独自 |
|---|---|---|---|---|
| 初回配置のMCP書き込み | 21 | 23 | 42（ノード木） | 20 |
| 新アイテム追加の差分 | +35行 / 1ファイル | +36 / 1 | **+13 / 2**（Kitを1つ） | +33 / 2 |
| 新アイテムの配置 | 5回（参照 + 登録配列） | 5回（システムも追加） | 3回（置くだけ） | 4回（置くだけ） |
| 機能の削除 | 1ファイルの途中を削る | 1ファイルの3か所を削る（範囲を誤ると隣の機能を消す） | フォルダを消すだけ | フォルダを消すだけ |
| 配置物1個の削除 | 登録配列に`null`が残る | 問題なし | 問題なし | 問題なし |
| 置き場所の誤り | 参照漏れはログで分かる | システムの付け忘れは無言 | ノードの外に置くと無言で動かない | ルートの外に置くとログ |

追加は「流れは基底、違いはKit」の形がいちばん小さい差分で済みます。削除は「機能 = フォルダ（module）」が安全です。

ノード木やゲームルートのように親子に意味を持たせる方式は、配置の手間が少なくなります。その代わり、置き間違いを見つける仕組みがいります。自動の配置チェックを入れるか、「親が無い」ことをログに出しましょう。

また、MCPで組むなら、タグ検索に頼らずcomponentの型や祖先探索で見つけてください。v43.xでは、MCPから`tag_component`にタグを書けませんでした（[EditableDesign](EditableDesign.md)の11）。

「世界に1つ」をワールド全体の探索で見つける形だと、同じ題材を2区画に置いたときに混ざってしまいます。ゲームのルートから祖先探索で見つければ、区画ごとに独立します。

## やりがちな失敗
- ルート直下からSendDownして、兄弟に届かない。
- 全体配信のイベントを消費して、受け手が順番に依存してしまう。
- cancelableを捨ててしまい、二重に購読してしまう。
- 途中で打ち切られると飛ばされる位置に、後始末を置いてしまう。
- 1つのentityに、同じ基底のcomponentを2つ付けてしまう。

## 確認したこと
- 未検証: 方式A〜Dの比較は、実際のプロジェクトの構成を読んで整理したものです。
- 片側だけ確認（v43.00のビルドとエディター）: 4つの実装案の比較。ランタイムは確認していません。
- 片側だけ確認: MCPで`tag_component`にタグを書けないこと（v43.x）。

## 関連
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [PlayerStateTags](PlayerStateTags.md)
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
