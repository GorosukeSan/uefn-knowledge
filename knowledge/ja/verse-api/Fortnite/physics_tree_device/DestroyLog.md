# physics_tree_device.DestroyLog

> 要約: 現在の丸太を破壊する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroys the current log.
DestroyLog<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

destroylog_example := class(creative_device):
    @editable
    Device:physics_tree_device = physics_tree_device{}

    OnBegin<override>()<suspends>:void =
        Device.DestroyLog()
```
