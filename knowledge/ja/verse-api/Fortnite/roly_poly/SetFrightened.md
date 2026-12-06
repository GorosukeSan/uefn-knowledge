# roly_poly.SetFrightened

> 要約: ローリーポリーの怯え状態を設定する。`true` で怯えさせ、`false` でなだめる。`Agent` を渡すと、通知されるイベントの `agent` として返される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set the Frightened status of the Roly Poly.
# * Setting to true will frighten the Roly Poly.
# * Setting to false will soothe the Roly Poly.
# * An 'agent' can be provided and will be passed back as the signaled events 'agent'.
# * Depending on the state the Roly Poly is in, it may take a few seconds for the FrightenedEvent to be signaled. Ex. When a player is in the Roly Poly, it will buck the player and enter the frightened state when it lands on solid ground.
SetFrightened<public>(Frightened:logic, Agent:?agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 状態によっては `FrightenedEvent` が通知されるまで数秒かかる（プレイヤーが乗っている場合は、地面に着地した時点で振り落として怯え状態になる）。
