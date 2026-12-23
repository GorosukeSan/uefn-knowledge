# damage_volume_device.GetDamage

> 要約: ボリューム内で毎ティック与えるダメージ量を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the damage to be applied each tick within the volume.
GetDamage<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、読み返し（0 と負の値は 1 になる）と既定値）: `SetDamage(0) → GetDamage → 外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒後に同じもの → 戻す → ダメージを戻す` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボリューム内で毎ティック与えるダメージ量を返す。
getdamage_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetDamage()
        Print("GetDamage の値: {Value}")
```
