# skilled_interaction_device.ClearQueue

> 要約: キュー内のすべての `agent` を消去し、キューに残っていたプレイヤーの配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears the queue of all `agent`(s).
# Returns an array of all the players that were still in the queue.
ClearQueue<public>():[]agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

clearqueue_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Removed := Device.ClearQueue()
        Print("待ち行列から {Removed.Length} 人を外した")
```
