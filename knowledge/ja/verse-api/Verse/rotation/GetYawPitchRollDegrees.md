# rotation.GetYawPitchRollDegrees

> 要約: 向きを、左右（yaw）・上下（pitch）・傾き（roll）の3つの角度に分けて返す関数。「左右の向きだけ使いたい」ときに便利です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SpatialMath`

## 使いどころ
プレイヤーの視点から左右の向きだけを取り出して、立て札や乗り物を同じ方角へ向けるようなときに使います。視点の回転をそのまま渡すと、見上げた分だけ立て札も傾いてしまいます。

「どの方向を向いているか」を`vector3`で欲しいだけなら、`GetForwardAxis()`の方が簡単です。

## 使い方
戻り値は3つの`float`を並べたtupleで、`(0)`がyaw、`(1)`がpitch、`(2)`がrollです。ボタンを押した人と同じ方角へ、小道具を向けるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

signpost_device := class(creative_device):

    @editable
    AimButton:button_device = button_device{}

    @editable
    Signpost:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        AimButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            ViewAngles := Character.GetGlobalViewTransform().Rotation.GetYawPitchRollDegrees()
            Current := Signpost.GetGlobalTransform()
            NewTransform := transform:
                Translation := Current.Translation
                # 左右だけを使い、上下と傾きは0にする
                Rotation := MakeRotationFromYawPitchRollDegrees(ViewAngles(0), 0.0, 0.0)
                Scale := Current.Scale
            Signpost.SetGlobalTransform(NewTransform)
```

yawは右が正、pitchは上が正です。作る側の[MakeRotationFromYawPitchRollDegrees](../SpatialMath/MakeRotationFromYawPitchRollDegrees.md)と同じ決まりなので、読んだ値をそのまま渡せます。

## 動きと注意点
返る値には範囲があり、作ったときの数字がそのまま返るとは限りません。向きとしては同じなので、作り直せば元の向きに戻ります。

| 作ったときの値（v44.00） | 返った値 |
| --- | --- |
| yaw 200 | yaw -160 |
| yaw 540 | yaw 180 |
| pitch 120 | yaw 180、pitch 60、roll -180 |

ほぼ真上や真下を向いた回転（pitchが約±89.9度を超えた所）では、pitchが±90、rollが0にまとめられ、残りの回転はyawに入ります。

そのため、「何度回したか」をこの値で数えることはできません。1周を超える回転を数えたい場合は、角度の`float`を自分の変数で持って、そこから回転を作ります。

2つの向きの差を調べるときも、yawどうしを引くと、179度と-179度の差が358度になってしまいます。差が欲しいなら`AngularDistanceDegrees`を使います。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3600}
@vm_no_effect_token
# Degrees version of `GetYawPitchRollRadians`.
(Rotation:rotation).GetYawPitchRollDegrees<native><public>()<reads><converges><predicts>:tuple(float, float, float)
```

## 関連
- [rotation](README.md)
- [fort_character.GetGlobalViewTransform](../../Fortnite/fort_character/README.md)
