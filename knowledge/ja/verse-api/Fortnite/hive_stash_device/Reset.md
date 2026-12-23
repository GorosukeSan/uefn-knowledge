# hive_stash_device.Reset

> 要約: ハイブスタッシュをリセットする。閉じて体力を全回復し、`ShouldPlayRescuedAnimation`・`CanBeDamaged`・`CanDropItems`・`InteractTextOverride`・`HiveStashStyle`を初期値に戻す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Reset the hive stash. This closes it, sets it to full health, and sets `ShouldPlayRescuedAnimation`, `CanBeDamaged`, `CanDropItems`, `InteractTextOverride`, and `HiveStashStyle` to their initial values.
# * This can also clear the link to a spawner depending on `ShouldKeepLinkOnReset`.
# * The hive stash will not reset if the rescue animation is currently playing.
(/Fortnite.com/Devices/hive_stash_device:)Reset<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

reset_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
