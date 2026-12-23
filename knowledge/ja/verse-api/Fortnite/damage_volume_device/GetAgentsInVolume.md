# damage_volume_device.GetAgentsInVolume

> 要約: ボリューム内に現在いる `agent` の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently occupying the volume.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、IsInVolume と GetAgentsInVolume が中・外で一致）: `SetDamage(0) → GetDamage → 外で IsInVolume・GetAgentsInVolume → 中へ TeleportTo → 0.5 秒後に同じもの → 戻す → ダメージを戻す` → `damage0=10 set0=1 setNeg=1 | outside in=0 n=0 | teleport=ok inside in=1 n=1 | back in=0 n=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ボリューム内に現在いる `agent` の配列を返す。
getagentsinvolume_example := class(creative_device):
    @editable
    Target:damage_volume_device = damage_volume_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgentsInVolume()
        Print("GetAgentsInVolume: {Agents.Length} 人")
```
