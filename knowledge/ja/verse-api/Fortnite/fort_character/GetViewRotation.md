# fort_character.GetViewRotation

> 要約: カメラ（視点）の向きと位置。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the rotation where this `fort_character` is looking or aiming at.
GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `GetViewLocation とキャラクターの位置` → `viewLoc=(X=-459.000000,Y=126.000000,Z=171.000000) charLoc=(X=-245.795120,Y=3.283064,Z=102.849461)`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、Verse 版と UE 版の前方向が軸を読み替えて一致・画面の中心の射線とも一致）: `視点の transform・UE 版の視点・画面との変換を比べる` → 一致

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# カメラ（視点）の向きと位置。
getviewrotation_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetViewRotation()
            Print("GetViewRotation を取得した")
```
