# scout_spire_device.IsActivated

> 要約: スパイアが現在アクティブかを返す。アクティブなら成功し、非アクティブなら失敗する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If this Spire is currently activated.
# * Succeeds if activated. Fails if deactivated
# * An activated Spire will react to enemies and take damage * Becomes activated from being enabled and players entering the `Activation Distance`
IsActivated<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isactivated_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsActivated[]):
            Print("スパイアは起動中")
        else:
            Print("スパイアは停止中")
```
