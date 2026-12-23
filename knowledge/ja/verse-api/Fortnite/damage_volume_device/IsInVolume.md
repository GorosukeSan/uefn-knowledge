# damage_volume_device.IsInVolume

> 要約: `Agent` がゾーン内にいれば成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Is true when `Agent` is in the zone.
IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、IsInVolume と GetAgentsInVolume が中・外で一致）: `SetDamage(0) → GetDamage → 外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒後に同じもの → 戻す → ダメージを戻す` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `Agent` がゾーン内にいれば成功する（`<decides>`）。
isinvolume_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsInVolume[Agent]):
            Print("IsInVolume が成功した")
        else:
            Print("IsInVolume が失敗した")
```
