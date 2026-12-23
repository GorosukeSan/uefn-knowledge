# roly_poly.SetFrightened

> 要約: ローリーポリーの怯え状態を設定する。`true` で怯えさせ、`false` でなだめる。`Agent` を渡すと、通知されるイベントの `agent` として返される。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetFrightened(true) → 3 秒 → SetFrightened(false) → 3 秒: FrightenEvent・SootheEvent（スポナー側）と GetTransform（スポナーの近くか）→ Dismiss → GetActiveRolyPoly` → `roly=(6600.000000,4200.000000,22.928784) spawner=(6600.000000,4200.000000,0.000000) old=(6600.000000,4200.000000,22.928784) verse=(L=-4200.000000,U=22.928784,F=6600.000000) | after true ev=fright | after false ev=fright,soothe | disable active=0`

## 注意点
- 状態によっては `FrightenedEvent` が通知されるまで数秒かかる（プレイヤーが乗っている場合は、地面に着地した時点で振り落として怯え状態になる）。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setfrightened_example := class(creative_device):
    @editable
    Spawner:roly_poly_spawner_device = roly_poly_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Spawn()
        if (Poly := Spawner.GetActiveRolyPoly[]?):
            Poly.SetFrightened(true, false)
```
