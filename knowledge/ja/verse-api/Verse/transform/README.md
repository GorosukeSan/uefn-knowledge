# transform

> 要約: 位置（`Translation`）・向き（`Rotation`）・大きさ（`Scale`）を1つにまとめた値。entityやデバイスを動かすときに、読んで、作って、渡します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
`GetGlobalTransform()`で今の状態を読むとこの型が返り、`SetGlobalTransform()`で動かすときもこの型を渡します。entityのほか、デバイス・小道具・キャラクターの`GetGlobalTransform()`も同じ型です。

| フィールド | 中身 | 省いたときの値 |
| --- | --- | --- |
| `Translation` | 位置。単位はcm（[vector3](../vector3/README.md)） | 原点 |
| `Rotation` | 向き（[rotation](../rotation/README.md)） | 回転なし |
| `Scale` | 大きさの倍率。軸ごとに持つ | 1倍 |

`transform{}`は「原点にあり、回転なし、等倍」です。位置だけを書いて`SetGlobalTransform`に渡すと、向きと大きさも初期値へ戻ってしまいます。一部だけを変えたい場合は、今の値を読んで、変えない分を写してください。

## 使い方
### 一部だけ変える
高さだけを変えて、向きと大きさは残すcomponentです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# シーンに1回だけ入れる物の例。外して入れ直すと、その分また上がる
lift_up_component<public> := class<final_super>(component):

    # 持ち上げる高さ（cm）
    @editable
    RiseCentimeters:float = 200.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Current := Entity.GetGlobalTransform()
        NewTransform := transform:
            Translation := Current.Translation + vector3{Up := RiseCentimeters}
            Rotation := Current.Rotation
            Scale := Current.Scale
        Entity.SetGlobalTransform(NewTransform)
```

### 相手から見た位置を求める
「装置の正面2m」のような位置は、ずれを相手の向きで回してから、相手の位置に足します。ボタンを押した人を装置の正面へ移して、装置と向かい合わせるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

face_to_face_device := class(creative_device):

    @editable
    CallButton:button_device = button_device{}

    # この装置から見た立ち位置（cm）
    @editable
    StandOffset:vector3 = vector3{Forward := 200.0}

    OnBegin<override>()<suspends>:void =
        CallButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Base := GetGlobalTransform()
        StandPosition := Base.Translation + StandOffset * Base.Rotation
        # 装置の向きから半回転させると、向かい合う
        HalfTurn := MakeRotationDegrees(vector3{Up := 1.0}, 180.0)
        Moved := logic:
            Character := Agent.GetFortCharacter[]
            Character.TeleportTo[StandPosition, Base.Rotation * HalfTurn]
        if (not Moved?):
            Print("移せなかった")
```

`StandOffset * Base.Rotation`で、装置がどちらを向いていても「装置から見た前」になります。回さずに足すと、装置の向きに関係なく、いつもワールドの前方向へ2mずれます。

## 動きと注意点
- `Offset * Base`のように`vector3`へ`transform`を丸ごと掛けると、大きさ → 回転 → 移動の順に適用されます。相手が2倍に拡大されていると、2mのずれも4mになります。大きさの影響を受けたくない場合は、上の例のように`Rotation`と`Translation`を別々に使います。
- `transform`どうしを掛ける演算子は、v44.10のdigestにはありません。2つ重ねるときは`(Offset * Inner) * Outer`と、内側から順に適用します。
- `transform`はセーブデータに直接入れられません。位置を保存したいなら、保存できる`vector3`で持ちます。
- `/UnrealEngine.com/Temporary/SpatialMath`にも同じ名前の型があります。`GetTransform()`が返すのはそちらなので、この型が欲しいときは`GetGlobalTransform()`を呼びます（[2つのSpatialMathの違い](../../UnrealEngine/SpatialMath/README.md)）。

## 宣言
```verse
@import_as("/*.FVTransform")
# A combination of scale, rotation, and translation, applied in that order.
transform<native><public> := struct<concrete><computes><predicts><uht_comparable>:
    @editable
    # The location of this `transform`.
    Translation<native><predicts><public>:vector3 = external {}

    @editable
    # The rotation of this `transform`.
    Rotation<native><predicts><public>:rotation = external {}

    @editable
    # The scale of this `transform`.
    Scale<native><predicts><public>:vector3 = external {}
```

## 関連
- [entity.SetGlobalTransform](../entity/SetGlobalTransform.md)
- [entity.SetLocalTransform](../entity/README.md)
- [座標系とBPからの変換](../../../uefn/02_SceneGraphDesign/CoordinatesAndBpConversion.md)
