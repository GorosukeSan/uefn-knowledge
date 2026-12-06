# Scene Graph プロジェクトのアーキテクチャ比較と共通設計原則

> 要約: Scene Graph 中心で書かれた複数の UEFN プロジェクトの構成を 4 つの方式（方式 A〜D）に整理して比較し、全方式に共通する設計原則と、選択が分かれた論点をまとめる。新規プロジェクトの骨格を決めるときに最初に読む。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（各方式の比較は実際のプロジェクトの構成を読んだ上での整理。最後の実装比較の節だけ別に確かさを書く）

## 問題 / 背景
方式 A〜D は、ジャンルも規模も異なるプロジェクトで使われているが、いずれも「creative_device を最小限にし、entity / component / scene_event で組む」方針で書かれている。共通部分は事実上の標準設計、分かれた部分はトレードオフとして扱える。

## 各方式の概要
| | 方式 A | 方式 B | 方式 C | 方式 D |
|---|---|---|---|---|
| 骨格 | 共通基盤モジュール（購読・cancelable・探索・Volume）を各機能が継承 | 共有層＋固有層の二層、System / Kit | Manager component 群＋共通ライフサイクル interface | 独立した System 群、抽象基底＋Kit |
| プレイヤー管理 | ルート直下の管理 component が参加/退出/リスポーン/撃破を全体 SendDown、状態は文字列状態 ID 集合 | 管理 component → プレイヤーごとの slot entity → attachment → view entity | 管理 component が `[player]` コントローラーオブジェクト（状態 enum・UI・購読・付属物・Disposed event）を持つ | ゾーン基底が出入りでプレイヤーを特定、ゲームループが挑戦者を 1 人ずつ保持 |
| 進行制御 | プレイ 1 回 > シーケンス > ラウンドの 3 層、遷移はルートクラス、終端イベント 1 本 | entity の木のステートマシン（sequence → node → transition → condition）＋起動/停止の合図 | 各 Manager がラウンド開始で処理開始、期間限定の処理は race ＋ defer | 直下の子 entity を Order 順に実行する Step 方式、race ＋ defer |
| 通知 | scene_event（全体は SimulationEntity から）＋公開 event 併設、消費禁止規約 | 自 entity / 全体 / プレイヤー slot への scene_event、変化は見た目 component が受ける | Manager の公開 `event(tuple(player, id))` を購読（プラグイン型） | scene_event の SendUp / SendDown、同 entity への Component.SendDown |
| 参照・発見 | 祖先探索・ワールド探索の汎用関数、デバイスはタグ＋命名接頭辞 | ワールド探索（サービスロケーター）、子 entity を設定データに | `@editable Manager:entity` ＋ GetComponent、キャッシュ、タグ＋interface キャスト | タグ検索（entity / デバイス）、interface キャスト |
| 設定 | @editable / 設定 entity / JSON 文字列の 3 口、`<castable>` キー | 入れ子設定クラス、ツールチップ用 Kit、`@editable_number` 範囲必須 | @editable の多態配列、プレハブ option | 配列を避けスカラーと子 entity＋Order（MCP 編集性重視） |

## 解決策（全方式共通の設計原則）

### 1. 機能は component、差分は派生 component の付け替え
全方式が「抽象基底 component が流れを持ち、派生が穴を埋める」形。モードや種類の違いを enum ではなく、どの派生を付けるか・entity の木の形で表す。→ [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)

### 2. 送り手は受け手を知らない
scene_event の SendUp / SendDown、または公開 event で通知し、受け手の追加で送り手を改修しない。兄弟に届かない仕様を前提に、全体通知は SimulationEntity から送る。全体配信は消費しない。→ [SceneEventRouting](SceneEventRouting.md) / [SceneEventConsumption](SceneEventConsumption.md)

### 3. 1 機能 = 1 モジュール、依存は一方向
機能ごとのフォルダ・module、アクセス指定子による公開範囲の制御、共通基盤 → 上位機能の一方向依存。→ [SystemKitFolderConvention](SystemKitFolderConvention.md)

### 4. 寿命の明示と後片付けの一元化
購読の cancelable を寿命別に保持し、`OnEndSimulation` / defer / 終端イベントのどれかで必ず片付ける。中断経路を race で集め、後始末は defer か「必ず通る 1 本の終端」に置く。→ [SubscriptionAndCancelables](SubscriptionAndCancelables.md) / [ComponentLifecycle](ComponentLifecycle.md) / [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md)

### 5. プレイヤー単位の状態は 1 か所に集約
状態 ID 集合・slot entity・コントローラーオブジェクトと形は違うが、「プレイヤーごとの状態と退出時の掃除を 1 か所で持つ」点は共通。途中参加者は、既存プレイヤーを先に処理してから購読する。→ [PerPlayerEntityPattern](PerPlayerEntityPattern.md) / [PlayerStateTags](PlayerStateTags.md)

### 6. 配置（エディター / MCP）で組み替えられる設計
子 entity を設定データにする、Order 付き子 entity、Action を子に足すだけで増える、タグを付けるだけで対象に入る。Verse を書き換えずに、レベル構成で機能を組める範囲を広げる。→ [ChildEntitiesAsData](ChildEntitiesAsData.md) / [EventHubAndActionPlugins](EventHubAndActionPlugins.md) / [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)

### 7. 参照を持てない相手はタグと interface
NPC の振る舞い・デバイス・横断的な一斉操作は、タグ検索と interface キャストで疎結合に扱う。

### 8. 「世界に 1 つ」の前提を明示
プレイヤー管理・レジストリ・グリッドなどは、世界に 1 つ置く前提で探す。クラス頭コメントや設計ドキュメントに「世界に 1 つ必要」と書く。→ [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)

## 選択が分かれた論点（トレードオフ）
| 論点 | 選択肢 | 判断の目安 |
|---|---|---|
| Manager の参照 | 探索関数（A, B, D） / `@editable` の entity 参照（C） | MCP・AI で配置するなら探索関数。人が明示的に紐付けたいなら @editable（設定漏れ検知を併用） |
| 依存先の初期化待ち | 固定 `Sleep(0.1)`（C の多く） / 1 フレーム `Sleep(0.0)`（B, D） / 準備完了 event の Await | 新規は event の Await。Sleep は暫定 |
| プレイヤー状態 | 文字列 ID 集合（A） / 状態 enum（C） / slot entity 配下の view（B） | 同時に複数状態を持つ・条件を宣言的に書くなら ID 集合＋参照カウント。単純なら enum |
| 進行制御 | 3 層フック（A） / ノード木（B） / Step 方式（D） | 単線の段階なら Step、分岐・モード選択ありならノード木、ラウンド反復と複数アクションの組み合わせなら 3 層 |
| 多態の設定 | `@editable` 多態配列（C） / 子 entity（B, D） / 1 entity 1 Action（A） | MCP 編集が必要なら子 entity。エディター専用なら多態配列も可 |
| 子の順序 | 並び順（B） / `Order` フィールド（D） | `Order` を使い、Find 系・GetEntities の返り順には頼らない |
| `OnEndSimulation` への依存 | fallback 扱い（A） / 主たる後始末（D） | どちらか一方に頼らず、両方で冪等に片付ける（→ [ComponentLifecycle](ComponentLifecycle.md)） |

## 追加・削除のしやすさの試算（同じ題材を 4 つの実装案で 1 回ずつ実装、片側だけ確認（v43.00 のビルドとエディター）。ランタイムは未確認）
題材は「ラウンド制・プレイヤーごとのスコア・取ると消えるコイン・中にいると加点のゾーン・HUD」。各案を 1 回ずつ書いた試算なので、下の行数・回数は目安で、傾向だけ読む。4 つの実装案は、Unity 風（Manager + @editable 参照 + 登録配列）、ECS 風（データ component + ルートのシステム群）、System / Kit 方式（System フォルダ + 基底と Kit + ノード木の進行 + slot。上の方式 B と同じ作り）、独自（ゲームルートの台帳 + 祖先探索 + 準備完了 event、機能 = フォルダ）。
| 観点 | Unity 風 | ECS 風 | System / Kit 方式 | 独自 |
|---|---|---|---|---|
| 初回配置の MCP 書き込み | 21 | 23 | 42（ノード木） | 20 |
| 新アイテム追加の差分 | +35 行 / 1 ファイル | +36 / 1 | **+13 / 2**（Kit を 1 つ） | +33 / 2 |
| 新アイテムの配置 | 5 回（参照 + 登録配列） | 5 回（システムも追加） | 3 回（置くだけ） | 4 回（置くだけ） |
| 機能の削除 | 1 ファイルの途中を削る | 1 ファイルの 3 か所を削る（範囲を誤ると隣の機能を消す） | フォルダを消すだけ | フォルダを消すだけ |
| 配置物 1 個の削除 | 登録配列に `null` が残る | 問題なし | 問題なし | 問題なし |
| 置き場所の誤り | 参照漏れはログで分かる | システムの付け忘れは無言 | ノードの外に置くと無言で動かない | ルートの外に置くとログ |
- 追加は「流れは基底、違いは Kit」が最小差分。削除は「機能 = フォルダ（module）」が安全。
- 親子に意味を持たせる方式（ノード木・ゲームルート）は配置の手間は少ないが、置き間違いを検出する仕組み（自動の配置チェック、または「親が無い」ことをログで出す）が要る。
- MCP は（v43.x では）`tag_component` にタグを書けなかった（[EditableDesign](EditableDesign.md) の 11。片側だけ確認）ので、MCP で組む前提なら、タグ検索ではなく component の型・祖先探索で見つける。
- 「世界に 1 つ」をワールド全体の探索で見つける形は、同じ題材を 2 区画に置くと混ざる。ゲームのルートから祖先探索で見つけると、区画ごとに独立する。

## アンチパターン（よくあるアンチパターン）
- ルート直下から SendDown して、兄弟に届かない。
- 全体配信イベントを消費して、受け手が順序依存になる。
- cancelable を捨てて、二重購読になる。
- 後始末を、中断経路で飛ばされる位置に置く。
- 1 entity に同じ基底の component を 2 つ付ける。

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
