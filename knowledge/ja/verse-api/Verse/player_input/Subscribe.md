# player_input.Subscribe

> 要約: Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands. The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Subscribes E to receive input_event scene events for this player's input actions. Delivery is in descending Priority order; entries with equal Priority receive events in subscription order. A component that returns true from its OnReceive consumes the event and stops delivery to lower-priority subscribers. See InputPriorities for the predefined priority bands.
# The subscription lasts until it is cancelled. While E is not in the scene it receives no events; once it is back in the scene it receives them again, without subscribing again.
Subscribe<public>(E:entity, Priority:rational)<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 確認済み（v44.00 実機、受けた logic_input_event の数と、別に数えた JumpedEvent）: `Space を 2 回押す。TraversalMapping を足す前 / 足した後 / 優先度の高い購読者が消費 / 全部 Cancel` → 足す前は 0 件（ジャンプはした）、足した後は 2 つの購読者が Begin 2・Trigger 4・End 2、消費すると優先度の低い方は 0 件、Cancel 後は 0 件。※ 購読だけでは届かず、`AddMapping` が要る

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SubscribeMenu(Input:player_input, Target:entity)<transacts>:cancelable =
    # Target の component が OnReceive で入力イベントを受け取る
    Input.Subscribe(Target, InputPriorities.Menu)
```
