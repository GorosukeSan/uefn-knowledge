# hero_chest_device.GetRankAsString

> 要約: チェストのランクを`string`で返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the chest rank as a `string`.
GetRankAsString<public>():string = external {}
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

# チェストのランクを`string`で返す。
getrankasstring_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetRankAsString()
        Print("GetRankAsString の値: {Value}")
```
