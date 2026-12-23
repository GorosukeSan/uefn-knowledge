# physics_boulder_device.ReleaseRollingBoulder

> 要約: 土台の上にボルダーがあれば転がし始める。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Releases the boulder sitting on the base, if there is one.
ReleaseRollingBoulder<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

releaserollingboulder_example := class(creative_device):
    @editable
    Device:physics_boulder_device = physics_boulder_device{}

    OnBegin<override>()<suspends>:void =
        Device.ReleaseRollingBoulder()
```
