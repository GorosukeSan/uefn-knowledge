# プレイヤーごとの entity / オブジェクト生成パターン

> 要約: プレイヤーごとの HUD・入力・演出・状態を、(a) プレイヤーごとの slot entity の下に view entity を作る方式、または (b) プレイヤーごとのコントローラーオブジェクトに集約する方式で書く。途中参加・退出・停止時の生成と後始末を一か所にまとめる。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- プレイヤー別の処理を各機能が `[player]` map で個別に持つと、退出時の掃除漏れ・途中参加の取りこぼしが起きる。
- プレイヤー単位の表示（自分にだけ見える物）は entity 単位でしか出し分けできない。
- 対策として、プレイヤーごとの slot entity / コントローラーオブジェクトを別に作り、そこにプレイヤー単位のデータを持たせる（player（agent）自体に自作 component を付ける設計は、v44.00 時点では確かめていない）。

## 解決策
以下の `player_registry_component`・`player_added_event`・`player_view_set`・`player_controller` などの型名は、このパターンの例として書いた自作のもので、公式の型ではない。

### 方式A: player_registry → slot → attachment → view（entity 木）
```
SimulationEntity
└─ PlayerRegistry (player_registry_component)
   ├─ Slot_P1  ← 参加者ごとに実行時生成
   │  ├─ View_Hud   (hud_view_component)   ← attachment が作る
   │  └─ View_Input (input_view_component)
   └─ Slot_P2 ...
```
- registry は参加者ごとに slot entity を子に作り、`player_added_event` / `player_removed_event` を全体へ送る。
- attachment 基底 component（抽象。`CreateView` を派生が実装）は、起動すると全 slot の下に view を作り、途中参加者には added イベントで作る。停止時は `detach_event{Source}` を送り view に自分を消させる。
- 元の component からの知らせは forward イベントで view へ、同じ人の view どうしは slot から SendDown する `player_event` でやりとり（SendToPlayer）。
- attachment 派生は 1 entity に 1 つまで → 同じ親の下に別 entity を作って 1 つずつ付ける。

### 方式B: プレイヤーごとのコントローラーオブジェクト
```verse
# 断片（player_state は自作の enum）
player_controller<public> := class:
    Player<public>:player
    var State<public>:player_state = player_state.Idle
    var Cancelables:[]cancelable = array{}
    var AttachedEntities:[]entity = array{}
    DisposedEvent<public>:event() = event(){}
    Dispose<public>():void =
        for (C : Cancelables) { C.Cancel() }
        for (E : AttachedEntities) { E.RemoveFromParent() }
        DisposedEvent.Signal()
```
- Manager が `[player]player_controller` を持ち、参加時に生成 ＋ `spawn{Run()}`、退出時に `Dispose()` ＋ map から除去。
- 他 component は `race: Controller.DisposedEvent.Await() / loop: ...` と書くだけで退出時にプレイヤーごとのループが終わる。
- 状態（遊んでいる場所など）と `StateChangedEvent`、Widget、参照カウント式のロック、付属 entity をここに集約する。

### 方式C: view を作る部品をフィールドで持つ（attachment 基底を継承しない）
方式A の attachment 抽象基底を継承させる代わりに、view を作りたい component が `player_view_set` のような部品を**フィールド**で持ち、`CreateView` に当たる関数値（またはコールバック）を渡す。
```verse
# 断片（player_view_set・hud_view_component は自作の部品）
hud_component<public> := class<final_super>(component):
    var Views<private>:player_view_set = player_view_set{}    # slot ごとの view entity と後片付けを持つ部品
    OnSimulate<override>()<suspends>:void =
        Views.Run(Entity, MakeHudView)                       # 既存プレイヤー → 途中参加 → 退出時の削除を部品が担う
    MakeHudView<private>(Player:player):component = hud_view_component{Player := Player}
```
- 1 entity に attachment 派生を 1 つしか付けられない制約（方式A）が無くなり、1 つの component が複数種類の view を持てる。
- 継承の段が増えないので、component は `class<final_super>(component)` の具象のままでよい（[AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md) の 8）。
- 未検証（型チェックだけ通した。UEFN のビルドと実行では確かめていない）

### 共通の原則
1. 生成は「既存プレイヤーを先に処理 → PlayerAdded を購読」（[SubscriptionAndCancelables](SubscriptionAndCancelables.md)）。
2. 退出・停止のどちらの経路でも view / 付属物が消えること（detach イベント or Dispose）。
3. 依存側 Manager はコントローラー生成後に引く必要がある → 「準備完了 event」を Await する（固定の `Sleep` で待たない）。
4. 自分にだけ見せたい物は実行時に entity を作って `SetPresentableToPlayers`（[RuntimeEntityConstruction](RuntimeEntityConstruction.md)）。未検証（v43 以降で変わった可能性）
5. プレイヤー単位の通知を全体イベントで送らない（1 人の達成が全員に効いてしまう）。プレイヤーを特定するイベント／状態にする。

## アンチパターン
- 機能ごとに `[player]` map を持ち、退出時の掃除を各自に任せる。
- 1 entity に attachment 派生を複数付ける。

## 関連
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [PlayerStateTags](PlayerStateTags.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
