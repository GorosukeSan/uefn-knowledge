# effect_volume_device

> 要約: 中に入った人や物に効果を与える、範囲型デバイスの共通の親です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れない型です（`<epic_internal>`）。受け継いでいるのは次の4つで、`@editable`にはこちらを書きます。

- [damage_volume_device](../damage_volume_device/README.md): ダメージを与える
- [fire_volume_device](../fire_volume_device/README.md): 火が付くかどうかを決める
- [mutator_zone_device](../mutator_zone_device/README.md): 範囲の中だけルールを変える
- [skydive_volume_device](../skydive_volume_device/README.md): 体を浮かせる

## 使い方
この型にあるのは有効と無効の切り替えだけです。種類の違う範囲を同じ関数で止めたいときに、引数の型として使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hazard_shutdown_device := class(creative_device):

    @editable
    StopButton:button_device = button_device{}

    @editable
    DamageAreas:[]damage_volume_device = array{}

    @editable
    FireAreas:[]fire_volume_device = array{}

    OnBegin<override>()<suspends>:void =
        StopButton.InteractedWithEvent.Await()
        for (Area : DamageAreas):
            StopHazard(Area)
        for (Area : FireAreas):
            StopHazard(Area)

    # どの種類の範囲でも受け取れる
    StopHazard(Area:effect_volume_device):void =
        Area.Disable()
```

`StopHazard`の引数が親の型なので、どの種類のデバイスもそのまま渡せます。

## 宣言
```verse
# Base class for types of volumes with special gameplay properties.
effect_volume_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 効果を有効にする。 |
| `Disable` | 効果を無効にする。 |
