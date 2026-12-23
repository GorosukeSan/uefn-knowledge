# scout_spire_device.IsEnabled

> 要約: スパイアが有効なら成功し、無効なら失敗する。無効の間は敵やプレイヤーに反応せず、ダメージも受けない。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the Spire is enabled and fails if it is disabled.
# * While disabled, the Spire is inactive: it will not react to players or take damage.
# * If the Spire is currently despawned, this function instead reports the enabled state the Spire will have the next time it is spawned.
IsEnabled<override>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- デスポーン中は、次にスポーンしたときの有効状態を返す。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isenabled_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.IsEnabled[]):
            Print("デバイスは有効")
        else:
            Print("デバイスは無効")
```
