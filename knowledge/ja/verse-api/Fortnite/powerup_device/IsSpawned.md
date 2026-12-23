# powerup_device.IsSpawned

> 要約: パワーアップが現在スポーンしていれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the powerup is currently spawned.
IsSpawned<public>()<transacts><decides>:void = external {}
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

isspawned_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsSpawned[]):
            Print("パワーアップが出ている")
        else:
            Print("パワーアップは出ていない")
```
