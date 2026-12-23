# creative_object.GetTransform

> 要約: `creative_object` のトランスフォームを cm 単位で返す。破棄された可能性がある場合は先に `creative_object.IsValid` を確認する必要があり、でないと実行時エラーになる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the transform of the `creative_object` with units in cm. You must check `creative_object.IsValid` before calling this if there is a possibility the object has been disposed or destroyed by gameplay.
# Otherwise a runtime error will result.
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `GetTransform（Temporary）と GetGlobalTransform（Verse.org）の位置` → `temp=(0.000000,0.000000,0.000000) verse=(L=0.000000,U=0.000000,F=0.000000) scaleX=1.000000`（creative_object そのものでは未確認）

## 注意点
- 破棄済みで呼ぶと実行時エラー。先に `IsValid` を確認する

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# トランスフォームを返す。
gettransform_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Transform := Prop.GetTransform()
        Print("高さ: {Transform.Translation.Z}")
```
