# System / Kit のフォルダ・モジュール規約

> 要約: 1 機能 = 1 `<機能名>System` フォルダ = 1 module。エディターで置く派生は役割ごとの `<役割>Kit` サブフォルダに分ける。共有層と固有層の二層、依存の向きの一覧、クラス頭コメントの定型で、人と AI の誤配置を減らす。assets.verse と Verse フォルダの名前が重なると 3593 でビルドが失敗する。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- Scene Graph の component は「どこに置くか（エディター配置か実行時生成か）」「親子の決まり」「同じ entity に要るもの」「世界に 1 つ要るもの」で動くかどうかが決まるが、コードから読み取りにくい。
- 機能間の依存が循環すると共有・同期ができなくなる。

## 解決策

### 1. フォルダ構成
```
<VerseRoot>/
├─ <RootModules>.verse          # <Shared><public> := module{} / <Local><public> := module{}
├─ <Shared>/                    # 複数プロジェクトで同期する共有部品
│  ├─ <SharedModules>.verse     # <Feature>System<public> := module{} を列挙
│  └─ <Feature>System/
│     ├─ <Feature>Component.verse   # 基底・共通関数・実行時生成 component
│     ├─ <Feature>Events.verse
│     ├─ <ツールチップ用>Kit/       # ToolTip とカテゴリの message
│     ├─ <条件用>Kit/               # この機能の材料で判定する条件
│     └─ <配置派生用>Kit/ ...       # エディターで置く派生
└─ <Local>/                     # このプロジェクトだけの派生・見た目・UI
   └─ <Feature>System/<見た目用>Kit/   # 同じ System 名で並べる
```
- 宣言するのは System のモジュールだけ。Kit はフォルダから自動でできるモジュール（`using { <Feature>System.<Role>Kit }`）。
- 参照の向きは固有層 → 共有層のみ。共有層を変えたら同期先への影響（エディターで上書きしていた値が既定に戻る等）を設計ルールのファイルに記録する。

### 2. 実行時に作るクラスは System 直下に置く
「Kit 内のクラスは別 System から生成しない」というプロジェクトの決まりにして、spawner など**実行時に作る component は System 直下**に置く。動作本体は System 直下の拡張関数に切り出し、エディター配置版（Kit、@editable あり）と実行時生成版（直下、@editable なし）の両方から呼ぶ。この決まりの技術的な理由（Kit の中のクラスを外から作れるか）は確かめていない（未検証）。
- フォルダを移すときは UEFN の Move で動かす（エディターで入れた値が消えない）。

### 3. 依存の向きを一覧にする
```
<Spawn>System -> <Activation>System, <Grid>System, <SceneGraphUtil>System, <Player>System
<Action>System -> <Activation>System, <Player>System, <Item>System
```
土台（Scene Graph 探索 / 起動合図 / 条件 / プレイヤー / 移動）から上位機能へ一方向に積み、新しい System を足すたびに書き足す。
- 一覧は手で書かず、`using { XxxSystem }` の集計から生成して差分を見る（手書きは更新されない）。
- 逆流の典型（System が多いプロジェクトで、多くの System が 1 つの循環に入っていた例から）:
  - 共通ユーティリティ（Volume など）が、プレイヤー管理 Manager の関数（状態 ID の付与）を直接呼ぶ → 共通層に interface か scene_event を置き、Manager がそれを実装する向きにする。
  - プレイヤー管理 Manager が 複数機能の入口・案内表示を抱える（数百行に膨らむ）→ Manager は参加・退出・状態 ID・チームに絞り、表示は各機能の component へ。
  - 「全体への中断通知」のような全員が使うイベントを、それを最初に必要とした機能 System に置く → 多数の System がその機能に依存し、共通層とも双方向になる。全員が使うイベントは共通層に置く。
- 純粋な土台（他の System に依存しない）がいくつ残っているかを数える。土台のつもりの System が上位に依存していたら、そこが循環の入口。

### 4. クラス頭コメントの定型
```verse
# 断片
# 役割：条件を満たしたら Target のノードへ進む
# 置き方：エディターで entity に付ける（実行時生成なら「実行時に作られる」）
# 親：node_component の entity の直下
# 子：条件を付けた entity を直下に 1 つ
# 同じ entity：なし / 世界に 1 つ必要：player_registry_component
# 前提・知らせ：condition_changed_event を SendUp で受ける
```

### 5. ツールチップ用 Kit で @editable の説明を集約
```verse
# 断片
# <ツールチップ用>Kit/CountdownTooltip.verse
CountdownCategory<public><localizes>:message = "カウントダウン"
SecondsToolTip<public><localizes>:message = "ノードに入ってから数える秒数。0 は…"

# 使う側
@editable_number(int):
    ToolTip := SecondsToolTip
    Categories := array{CountdownCategory}
    MinValue := option{1}
    MaxValue := option{600}
Seconds<public>:int = 5
```
ToolTip には単位・0 の意味・既定値・関係する設定・落とし穴（「既定の entity のままだと何も起きない」）を書く。数値は必ず `@editable_number` で Min/Max を付ける。

### 6. アセットモジュール
UEFN が生成するアセットの Verse クラスは 1 ファイルで `Material / Mesh / VFX / UI` の public module に分類する。
- v42 まではアセットモジュールは既定で internal で、必要な階層だけ `<public>` にして公開範囲を絞っていた。
- v43.00 のリリースノートによると、v43 から、リフレクトされたアセットを持つモジュールはプロジェクト全体から見える（公式ドキュメント）。分類 module の役割は「公開範囲の制御」より「名前の衝突を避ける置き場」になる。衝突したら修飾子を付けるか using を見直す。未検証（v43 以降で変わった可能性。実機での名前衝突の出方は確かめていない）。

### 7. Verse フォルダとコンテンツフォルダの名前を分ける
- `/<Proj>/X/*.verse` を置くと `X` は internal の Verse モジュールになる。同じ `X` の下にアセット（prefab・マテリアル）を置くと、生成される `<Proj>.assets.verse` が `X` の中のモジュールを参照できず、ビルドが 3593（internal module へのアクセス）で失敗する。ビルドで確認（v43.00）
- 対策: コード用のフォルダ（例 `Code/` 以下の System）とアセット用のフォルダ（例 `Assets/` 以下）を最初から分ける。後から .verse を移動すると component のクラスパスが変わり、置いてある component を付け直す必要がある（[05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)）。
- **クラスパスの形と、リファクタリングの影響度**（片側だけ確認（v43.00）。レベルの entity の .uasset に文字列で入っている）: component は `<コードフォルダ>-<System フォルダ>-<クラス名>`（例 `Code-SpawnSystem-spawn_point_component`）で保存される。module 宣言を書かずフォルダを暗黙の module にしていても同じ。したがって
  | 変更 | 配置済み entity への影響 |
  |---|---|
  | 同じフォルダ内でファイルを分割する・ファイル名を変える | **なし**（クラスパスは変わらない）。大きいファイルの分割はここから |
  | クラス名を変える、フォルダ間で移動する、フォルダ名を変える | **参照が切れる**。新クラスを配置してから旧を消す（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md) の 1） |
  影響を確かめるには `grep -aoh "<コードフォルダ>-[A-Za-z]*System-[a-z_]*component" <entity>.uasset` で、どのクラスがどの entity に置かれているかを先に数える。

## アンチパターン
- 実行時に生成したい component を Kit に置く。
- 機能間の依存を記録せず、共有層が固有層を参照する。
- @editable を component 直下から設定クラスへ移すとき、配置済みの上書き値が既定に戻ることを記録しない。

## 関連
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
