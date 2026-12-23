# guard_spawner_device.GetName

> 要約: ガードの名前を返す。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the name of the guard in the hire the guard conversation and elimination feed.
GetName<public>():string = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- v44.00: `GetName` → `ProbeGuard`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ガードの名前を返す。
getname_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetName()
        Print("GetName の値: {Value}")
```
