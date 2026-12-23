# vfx_creator_device.TogglePauseForAll

> 要約: すべての `agent` の位置で、エフェクトが再生中なら一時停止し、一時停止中なら再開する。一時停止するとエフェクトはその場で静止する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused.
# When paused the effect freezes in place.
TogglePauseForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `BeginForAll → TogglePauseForAll ×2 → EndForAll` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

togglepauseforall_example := class(creative_device):
    @editable
    Device:vfx_creator_device = vfx_creator_device{}

    OnBegin<override>()<suspends>:void =
        Device.TogglePauseForAll()
```
