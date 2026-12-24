# SpatialMath.MakeRotationDegrees

> 要約: 「どの軸で、何度回すか」から回転を作る関数。コマのように回す、扉を開く、円の上に並べる、といった場面で使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
回す軸がはっきりしているときに使います。上向きの軸なら左右に、左向きの軸なら上下に、前向きの軸なら横へ傾く回転になります。視点のように左右と上下を別々の数で持っているなら、[MakeRotationFromYawPitchRollDegrees](MakeRotationFromYawPitchRollDegrees.md)の方が書きやすいです。

正の角度で回る向きは、右手の親指を軸の方向へ立てたときに、残りの指が巻く向きです。

| 軸 | 90度で |
| --- | --- |
| `vector3{Up := 1.0}` | 前を向いていた物が左を向く |
| `vector3{Left := 1.0}` | 前を向いていた物が下を向く |
| `vector3{Forward := 1.0}` | 左側が上に持ち上がる |

## 使い方
ラウンドの開始地点のように、中心のまわりへ均等に並べて、全員を内側へ向けるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

circle_start_device := class(creative_device):

    @editable
    GatherButton:button_device = button_device{}

    # 円の半径（cm）
    @editable
    Radius:float = 400.0

    OnBegin<override>()<suspends>:void =
        GatherButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Center := GetGlobalTransform().Translation
        UpAxis := vector3{Up := 1.0}
        Characters :=
            for:
                Player : GetPlayspace().GetPlayers()
                Character := Player.GetFortCharacter[]
                Character.IsActive[]
            do:
                Character
        # 人数で360度を割り、順番に角度をずらす
        StepDegrees := 360.0 / (Characters.Length * 1.0)
        for (Index -> Character : Characters):
            Turn := MakeRotationDegrees(UpAxis, StepDegrees * Index)
            StandPosition := Center + vector3{Forward := Radius} * Turn
            FaceCenter := Turn * MakeRotationDegrees(UpAxis, 180.0)
            Moved := logic{Character.TeleportTo[StandPosition, FaceCenter]}
            if (not Moved?):
                Print("移せなかった")
```

「前へ`Radius`」というずれを、1人ごとに角度を変えて回すと、円の上の位置になります。`Turn`だけだと外向きなので、後ろから半回転を足して中心へ向けています。

## 動きと注意点
- 軸の長さは結果に関係しません。`vector3{Up := 5.0}`でも同じ回転になります。
- 長さ0の軸を渡しても失敗せず、`NaN`の回転になります。2点の差などから軸を作るときは、先に`IsAlmostZero[]`で外してください。
- 360度を超えた角度も渡せます。ただ、360度で作った回転は、見た目は元の向きでも`IdentityRotation()`と`=`で一致しません。向きを比べるときは`AngularDistanceDegrees`を使います。
- `MakeRotationRadians`は、角度をラジアンで渡すところだけが違います。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
# Degrees version of `MakeRotationRadians`
MakeRotationDegrees<public>(Axis:vector3, Angle:float)<reads><predicts>:rotation = external {}
```

## 関連
- [rotation](../rotation/README.md)
- [回り続ける障害物](../../../uefn/06_Samples/RotatingObstacle.md)
