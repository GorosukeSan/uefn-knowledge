# damage_volume_device.SetDamage

> 要約: ボリューム内で毎ティック与えるダメージ量を設定する。`Damage` は `1` から `500` に丸められる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
SetDamage<public>(Damage:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、読み返し（0 と負の値は 1 になる）と既定値）: `SetDamage(0) → GetDamage → 外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒後に同じもの → 戻す → ダメージを戻す` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## 注意点
- `Damage` は1〜500に丸められる

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# ボリューム内で毎ティック与えるダメージ量を設定する。`Damage` は `1` から `500` に丸められる。
setdamage_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetDamage(10)
```
