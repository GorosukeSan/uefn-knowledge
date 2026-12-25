# Scene Graph プロジェクトのアーキテクチャ比較と共通設計原則

> 要約: Scene Graphで新しいプロジェクトを始めるけれど全体をどう組み立てるか迷う、という人向けに、共通する考え方と、作りが分かれる所の選び方をまとめました。
> 対象: UEFN v43.00

`creative_device`を最小限にして、entity / component / scene_eventで組むときの設計をまとめました。どの作りでも共通する考え方が先、作りが分かれる所の選び方が後です。

## 共通する考え方

### 1. 機能はcomponent、差分は派生の付け替え
「抽象クラスのcomponentが流れを持ち、違うところだけを派生が書く」形にします。モードや種類の違いは`enum`を使わず、どの派生を付けるか、entityの親子をどう組むかで表します（[抽象クラスのcomponent ＋ Kit（派生）パターン](AbstractBaseAndKitPattern.md)）。

### 2. 送り手は受け手を知らない
通知はscene_eventのSendUp / SendDownか、公開eventで行います。受け手を足すたびに送り手を直さなくて済むようにするためです。

scene_eventは兄弟には届かないので、全体への通知はSimulationEntityから送ります。全体配信は消費しません（[scene_eventのルーティング](SceneEventRouting.md) / [scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)）。

### 3. 1機能 = 1モジュール、依存は一方向
機能ごとにフォルダとmoduleを分けて、アクセス指定子で公開する範囲を絞ります。依存は、共通基盤から上の機能への一方向です（[System / Kitのフォルダ・モジュール規約](SystemKitFolderConvention.md)）。

### 4. 寿命をはっきりさせて、後片付けは1か所に
サブスクライブのcancelableは寿命ごとに持ちます。そして`OnEndSimulation`、`defer`、終了イベントのどれかで必ず片付けます。

途中で打ち切る経路は`race`に集めます。後始末は`defer`か「必ず通る1つの終了処理」に置きましょう（[サブスクライブとcancelableの管理](SubscriptionAndCancelables.md) / [componentのライフサイクル](ComponentLifecycle.md) / [ライフサイクルの層分けと「必ず通る1つの終了処理」](LifecycleLayersAndSingleTermination.md)）。

### 5. プレイヤーごとの状態は1か所に集める
状態IDの集合、slot entity、コントローラーオブジェクトなど、どの形にしても「プレイヤーごとの状態と退出時の掃除」は1か所で持ちます。

途中参加に備えて、今いるプレイヤーを先に処理してからサブスクライブします（[プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md) / [プレイヤー状態タグ](PlayerStateTags.md)）。

### 6. 配置で組み替えられるようにする
子entityを設定データにする、Order付きの子entityを並べる、Actionを子に足すだけで増える、タグを付けるだけで対象に入る、といった形です。Verseを書き換えずに、エディタやMCPのレベル構成で組める範囲を広げます（[子entityを設定データとして使う](ChildEntitiesAsData.md) / [起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md) / [タグとinterfaceキャストで相手を探す](TagAndInterfaceDiscovery.md)）。

### 7. 参照を持てない相手はタグとinterface
NPCの振る舞い、デバイス、いろいろな所をまとめて操作する処理は、参照で直接つなぎません。タグ検索とinterfaceキャストで、ゆるくつなぎます。

### 8. 「ワールドに1つ」の前提は書いておく
プレイヤー管理、レジストリ、グリッドなどは、ワールドに1つ置く前提で探します。クラスの先頭のコメントや設計ドキュメントに「ワールドに1つ必要」と書いておいてあげましょう（[Manager / Registryの探し方と依存の示し方](ManagerAndRegistryLookup.md)）。

## 分かれたところはどう選ぶか
| 論点 | 選択肢 | 判断の目安 |
|---|---|---|
| Managerの参照 | 探索関数 / `@editable`のentity参照 | MCPやAIで配置するなら探索関数。人が明示的に紐付けたいなら`@editable`（設定漏れの検知も併用） |
| 依存先の初期化待ち | 固定の`Sleep(0.1)` / 1フレームの`Sleep(0.0)` / 準備完了eventのAwait | 新しく作るならeventのAwait。Sleepは暫定の手段です |
| プレイヤー状態 | 文字列IDの集合 / 状態enum / slot entity配下のview | 複数の状態を同時に持つ、必要な状態を並べるだけで条件を書きたいならID集合＋参照カウント。単純ならenum |
| 進行制御 | 3層のフック / ノードツリー / Step方式 | 一本道の段階ならStep、分岐やモード選択があるならノードツリー、ラウンドの繰り返しと複数アクションの組み合わせなら3層 |
| 種類ごとに違う設定 | `@editable`の抽象クラスの配列 / 子entity / 1entityに1Action | MCPで編集したいなら子entity。エディタ専用なら抽象クラスの配列でも大丈夫です |
| 子の順序 | 並び順 / `Order`フィールド | `Order`を使い、Find系やGetEntitiesが返す順番には頼りません |
| `OnEndSimulation`への依存 | 予備の扱い / 主な後始末 | 片方に頼らず、両方で何度呼ばれても大丈夫なように片付けます（[componentのライフサイクル](ComponentLifecycle.md)） |

## 追加・削除のしやすさを比べる
同じ題材を4つの実装案で1回ずつ書いて比べてみました。題材は「ラウンド制・プレイヤーごとのスコア・取ると消えるコイン・中にいると加点のゾーン・HUD」です。v43.00でビルドとエディタの配置まで行い、プレイはしていない1回ずつの試算なので、行数や回数は目安にして、傾向だけ読んでください。

4つの案はこうなっています。

- Unity風: Manager + `@editable`参照 + 登録配列
- ECS風: データcomponent + ルートのシステム群
- System / Kit方式: Systemフォルダ + 基底とKit + ノードツリーの進行 + slot
- 独自: ゲームルートに置く管理用の一覧 + 祖先探索 + 準備完了event、機能 = フォルダ

| 観点 | Unity風 | ECS風 | System / Kit方式 | 独自 |
|---|---|---|---|---|
| 初回配置のMCP書き込み | 21 | 23 | 42（ノードツリー） | 20 |
| 新アイテム追加の差分 | +35行 / 1ファイル | +36 / 1 | **+13 / 2**（Kitを1つ） | +33 / 2 |
| 新アイテムの配置 | 5回（参照 + 登録配列） | 5回（システムも追加） | 3回（置くだけ） | 4回（置くだけ） |
| 機能の削除 | 1ファイルの途中を削る | 1ファイルの3か所を削る（範囲を誤ると隣の機能を消す） | フォルダを消すだけ | フォルダを消すだけ |
| 配置物1個の削除 | 登録配列に`null`が残る | 問題なし | 問題なし | 問題なし |
| 置き場所の誤り | 参照漏れはログで分かる | システムを付け忘れてもログが出ない | ノードの外に置くと、ログも出ずに動かない | ルートの外に置くとログが出る |

追加は「流れは基底、違いはKit」の形がいちばん小さい差分で済みます。削除は「機能 = フォルダ（module）」が安全です。

ノードツリーやゲームルートのように親子に意味を持たせる方式は、配置の手間が少なくなります。その代わり、置き間違いを見つける仕組みがいります。自動の配置チェックを入れるか、「親が無い」ことをログに出しましょう。

また、MCPで組むなら、タグ検索に頼らずcomponentの型や祖先探索で見つけてください。v43.xでは、MCPから`tag_component`にタグを書けませんでした（[@editableの設計](EditableDesign.md)の11）。

「ワールドに1つ」をワールド全体の探索で見つける形だと、同じ題材を2区画に置いたときに混ざってしまいます。ゲームのルートから祖先探索で見つければ、区画ごとに独立します。

## やりがちな失敗
- ルート直下からSendDownして、兄弟に届かない。
- 全体配信のイベントを消費して、受け手が順番に依存してしまう。
- cancelableを捨ててしまい、二重にサブスクライブしてしまう。
- 途中で打ち切られると飛ばされる位置に、後始末を置いてしまう。
- 1つのentityに、同じ基底のcomponentを2つ付けてしまう。

## 関連
- [抽象クラスのcomponent ＋ Kit（派生）パターン](AbstractBaseAndKitPattern.md)
- [scene_eventのルーティング](SceneEventRouting.md)
- [scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)
- [System / Kitのフォルダ・モジュール規約](SystemKitFolderConvention.md)
- [サブスクライブとcancelableの管理](SubscriptionAndCancelables.md)
- [componentのライフサイクル](ComponentLifecycle.md)
- [ライフサイクルの層分けと「必ず通る1つの終了処理」](LifecycleLayersAndSingleTermination.md)
- [プレイヤーごとのentity / オブジェクト生成パターン](PerPlayerEntityPattern.md)
- [プレイヤー状態タグ](PlayerStateTags.md)
- [子entityを設定データとして使う](ChildEntitiesAsData.md)
- [起点component ＋ 子孫Action / 公開イベントによるプラグイン型拡張](EventHubAndActionPlugins.md)
- [タグとinterfaceキャストで相手を探す](TagAndInterfaceDiscovery.md)
- [Manager / Registryの探し方と依存の示し方](ManagerAndRegistryLookup.md)
