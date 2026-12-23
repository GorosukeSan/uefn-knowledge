# fort_character.GetGlobalViewTransform

> 要約: 視点の transform（/Verse.org/SpatialMath）。v44.00 で入った。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the transform this `fort_character` is looking or aiming from, with identity scale.
GetGlobalViewTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetGlobalViewTransform の位置を GetViewLocation（UE の座標）と比べる` → `loc=(L=-126.000000,U=171.000000,F=-459.000000) viewLocUE=(X=-459.000000,Y=126.000000,Z=171.000000) scaleF=1.000000`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、Verse 版と UE 版の前方向が軸を読み替えて一致・画面の中心の射線とも一致）: `視点の transform・UE 版の視点・画面との変換を比べる` → 一致

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 視点の transform（/Verse.org/SpatialMath）。v44.00 で入った。
getglobalviewtransform_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetGlobalViewTransform()
            Print("GetGlobalViewTransform: {Value.Translation.Up}")
```
