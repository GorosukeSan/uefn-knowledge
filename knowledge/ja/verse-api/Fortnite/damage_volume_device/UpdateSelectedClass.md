# damage_volume_device.UpdateSelectedClass

> 要約: *Selected Class* を `Agent` のクラスに更新する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Updates *Selected Class* to `Agent`'s class.
UpdateSelectedClass<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetDamage(0) → GetDamage → 外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒後に同じもの → 戻す → ダメージを戻す` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# *Selected Class* を `Agent` のクラスに更新する。
updateselectedclass_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.UpdateSelectedClass(Agent)
```
