# scout_spire_device.Despawn

> 要約: エフェクトを再生せずに、スパイアを即座に非表示にする。すでに破壊またはデスポーンされている場合は何もしない。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Hides the spire immediately without playing any vfx
# * Does nothing if the Spire is already destroyed or despawned.
Despawn<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

despawn_example := class(creative_device):
    @editable
    Device:scout_spire_device = scout_spire_device{}

    OnBegin<override>()<suspends>:void =
        # エフェクトなしでスパイアを消す。
        Device.Despawn()
```
