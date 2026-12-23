# creative_object.SetGlobalTransform

> 要約: このオブジェクトのグローバルトランスフォームを設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the global transform of this object.
SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `SetGlobalTransform(Forward+70) → GetGlobalTransform と GetTransform → 戻す` → `dF=70.000000 tempMoved=70.000000,0.000000 back=0.000000`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 小道具のグローバルのトランスフォームを 100cm 持ち上げる。
setglobaltransform_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Transform := Prop.GetGlobalTransform()
        Raised := transform{Translation := Transform.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, Rotation := Transform.Rotation, Scale := Transform.Scale}
        Prop.SetGlobalTransform(Raised)
```
