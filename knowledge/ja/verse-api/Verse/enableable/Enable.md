# enableable.Enable

> 要約: 有効にする。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Enable this object.
Enable<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `enableable として Disable → Enable` → `afterReEnable=on`

## 例
```verse
using { /Verse.org/Simulation }

TurnOn(Target:enableable):void =
    Target.Enable()
```
