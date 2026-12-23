# chair_device.IsOccupied

> 要約: チェアに誰かが座っていれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the chair is currently occupied.
IsOccupied<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# チェアに誰かが座っていれば成功する（`<decides>`）。
isoccupied_example := class(creative_device):
    @editable
    Target:chair_device = chair_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsOccupied[]):
            Print("IsOccupied が成功した")
        else:
            Print("IsOccupied が失敗した")
```
