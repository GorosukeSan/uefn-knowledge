# creative_device.GetTransform

> 要約: `creative_device` のトランスフォームを cm 単位で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the transform of the `creative_device` with units in cm.
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 確認済み（v44.00 実機、SetGlobalTransform の後、GetTransform と GetGlobalTransform が同じだけ動いた）: `GetTransform（Temporary）と GetGlobalTransform（Verse.org）の位置` → `temp=(0.000000,0.000000,0.000000) verse=(L=0.000000,U=0.000000,F=0.000000) scaleX=1.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# トランスフォームを返す。
gettransform_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Transform := Self.GetTransform()
        Print("高さ: {Transform.Translation.Z}")
```
