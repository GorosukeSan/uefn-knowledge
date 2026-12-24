# SpatialMath.MakeShortestRotationBetween

> 要約: ある方向を、別の方向へ向ける一番短い回転を作る関数。「相手の方を向かせる」ときの定番です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
相手の位置が分かっていて、そちらへ向けたいときに使います。1つ目に「今の前」、2つ目に「向けたい方向」を渡します。entityの前は`Forward`なので、1つ目はたいてい`vector3{Forward := 1.0}`です。

2つの`vector3`の長さは関係ありません。位置の差をそのまま渡せます。

## 使い方
一番近い人の方を、左右にだけ向き続ける案内役のcomponentです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

face_nearest_component<public> := class<final_super>(component):

    # この距離より近い人を見る（cm）
    @editable
    NoticeDistance:float = 1000.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.0)
            if (Target := FindNearestPosition[]):
                FaceTo(Target)

    # 近くに動ける人がいなければ失敗する
    FindNearestPosition()<transacts><decides>:vector3 =
        Here := Entity.GetGlobalTransform().Translation
        var Nearest:?vector3 = false
        var NearestDistance:float = NoticeDistance
        for:
            Player : Entity.GetPlayspaceForEntity[].GetPlayers()
            Character := Player.GetFortCharacter[]
            Character.IsActive[]
            Position := Character.GetGlobalTransform().Translation
            PlayerDistance := Distance(Here, Position)
            PlayerDistance < NearestDistance
        do:
            set Nearest = option{Position}
            set NearestDistance = PlayerDistance
        Nearest?

    FaceTo(Target:vector3):void =
        Current := Entity.GetGlobalTransform()
        Offset := Target - Current.Translation
        FlatOffset := vector3{Forward := Offset.Forward, Left := Offset.Left}
        if (not FlatOffset.IsAlmostZero[1.0]):
            NewTransform := transform:
                Translation := Current.Translation
                Rotation := MakeShortestRotationBetween(vector3{Forward := 1.0}, FlatOffset)
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

`Up`を抜いた`FlatOffset`を渡しているのは、相手が高い所にいるときに、体ごと後ろへ反らせないためです。砲台のように上下にも向けたい場合は、`Offset`をそのまま渡します。

## 動きと注意点
- 長さ0の`vector3`を渡しても失敗しません。回していない回転が返るので、急に正面を向いたように見えます。例では、重なっているときは今の向きのまま何もしないようにしました。
- ちょうど真後ろへ向ける場合は、どちら回りも同じ長さです。回る軸は関数の側で決まるので、軸を選びたいときは`MakeRotationDegrees(軸, 180.0)`で作ります。
- 決まるのは「前をどこへ向けるか」だけで、頭の上をそろえる働きはありません。斜め上へ向けたときに傾きが気になる場合は、左右と上下の角度に分けて[MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md)で作ります。
- 一瞬で向きが変わります。少しずつ向けたい場合は、この結果を[Slerp](Slerp.md)の行き先にします。
- ある向き`A`から別の向き`B`への回転（どちらも`rotation`）が欲しい場合は、`A.Invert() * B`と書きます。

## 宣言
```verse
@vm_no_effect_token
# Makes the smallest angular `rotation` from `InitialVector` to `FinalVector` two vectors of arbitrary length such that:
# `InitialVector * MakeShortestRotationBetween(InitialVector, FinalVector) = FinalVector` and
# `MakeShortestRotationBetween(InitialVector, FinalVector)?.GetAngleRadians()` is as small as possible.
MakeShortestRotationBetween<native><public>(InitialVector:vector3, FinalVector:vector3)<reads><converges><predicts>:rotation
```

## 関連
- [rotation](../rotation/README.md)
- [一番近いプレイヤーを追いかける](../../../uefn/06_Samples/ChasePlayer.md)
