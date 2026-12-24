# fort_crouch_component.SetCrouchSpeed

> 要約: しゃがみ移動の速さを1つの値で決める、v43.12までの関数。
> 対象: UEFN v43.12 ／ モジュール: `/Fortnite.com/Characters`

v44.00のdigestから無くなりました。代わりは[SetCrouchRunSpeed](SetCrouchRunSpeed.md)・[SetCrouchJogSpeed](SetCrouchJogSpeed.md)・[SetCrouchWalkSpeed](SetCrouchWalkSpeed.md)です。

## 書き換え方
v44.00で、1つだった速さが動き方ごとに分かれました。フィールドの`CrouchSpeed`も、`CrouchWalkSpeed`・`CrouchJogSpeed`・`CrouchRunSpeed`の3つに変わっています。

前へ進む速さだけ変えたいなら、`SetCrouchRunSpeed`で足ります。初期設定では、前へ進む間はいつも「走っている」扱いになるためです。後ろ向きなど前以外の動きには、`SetCrouchJogSpeed`の値が使われます。

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }

# 前へ進むしゃがみ移動と、それ以外の向きのしゃがみ移動を、同じ速さにそろえる
SetAllCrouchSpeeds(Character:entity, Speed:float)<transacts>:void =
    if (Crouch := Character.GetComponent[fort_crouch_component]):
        Crouch.SetCrouchRunSpeed(Speed)
        Crouch.SetCrouchJogSpeed(Speed)
```
（型チェック済み・v44.10）

横と後ろだけ遅くしたい場合は、速さではなく[SetSidewaysSpeedModifier](SetSidewaysSpeedModifier.md)と[SetBackwardSpeedModifier](SetBackwardSpeedModifier.md)の倍率（0から1）で調整します。

## 宣言（v43.12まで）
```verse
SetCrouchSpeed<native><public>(NewCrouchSpeed:float)<transacts>:void
```

## 関連
- [fort_crouch_component](README.md)
