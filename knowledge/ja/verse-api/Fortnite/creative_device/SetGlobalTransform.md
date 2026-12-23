# creative_device.SetGlobalTransform

> 要約: このデバイスのグローバルトランスフォームを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the global transform of this device.
SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 確認済み（v44.00 実機、GetGlobalTransform と GetTransform の両方で変化を確認）: `SetGlobalTransform(Forward+70) → GetGlobalTransform と GetTransform → 戻す` → `dF=70.000000 tempMoved=70.000000,0.000000 back=0.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# グローバルのトランスフォームを設定する。
setglobaltransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := Self.GetGlobalTransform()
        Raised := transform{Translation := Transform.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, Rotation := Transform.Rotation, Scale := Transform.Scale}
        Self.SetGlobalTransform(Raised)
```
