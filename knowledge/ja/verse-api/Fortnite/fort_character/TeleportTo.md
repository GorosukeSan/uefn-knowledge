# fort_character.TeleportTo

> 要約: キャラクターを指定した位置と向きへ一瞬で移します。プレイ範囲の外や、体が収まらない場所を指定すると失敗します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4400}
# Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void
```

## 使い方
行き先に人や物があると移せないので、大事な移動には候補をいくつか用意しておきます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 候補を上から試し、最初に入れた所へ移す
rescue_point_device := class(creative_device):
    @editable
    RescueButton:button_device = button_device{}

    # 行き先の目印。優先したい順に並べ、当たり判定は切っておく
    @editable
    Markers:[]creative_prop = array{}

    OnBegin<override>()<suspends>:void =
        RescueButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            MoveToFirstFree[Character]
        then:
            Print("移した")
        else:
            Print("どの候補にも移せなかった")

    MoveToFirstFree(Character:fort_character)<transacts><decides>:void =
        var Moved:logic = false
        for (Marker : Markers):
            Destination := Marker.GetGlobalTransform()
            if (not Moved?, Character.TeleportTo[Destination.Translation, Destination.Rotation]):
                set Moved = true
        Moved?
```

`TeleportTo[]`は失敗しても元の位置のままなので、次の候補をそのまま試せます。1つ成功した後は`not Moved?`で外れ、残りの候補へは移りません。全部だめなら最後の`Moved?`で関数ごと失敗して、`else`へ進みます。

目印のpropに当たり判定があると、その中へ移すことになり、失敗したり外へ押し出されたりします。目印の当たり判定は切っておきましょう。

## 視点も一緒に回る
渡した向きのヨーとピッチは、体だけでなくカメラにも効きます。用途で渡す値を変えます。

- 位置だけ移す: 向きに`Character.GetGlobalViewTransform().Rotation`（今の視点）を渡す
- その場で振り向かせる: 位置に`Character.GetGlobalTransform().Translation`（今の位置）を渡す

## 移した後に流される
走っている人を移すと、勢いが残って到着点から流れます。ぴたりと止めたいときは、移した直後に短く[PutInStasis](PutInStasis.md)します。逆の順番だと`TeleportTo[]`が失敗します。

成功が返っても、高さが変わっていないことがあります。別の区画へ送るような大事な移動では、0.2秒ほど後の位置も見て確かめます（[位置の確かめ方](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)の3）。

## entityのSetGlobalTransformとの選び方
体のentityの`SetGlobalTransform`でも移せますが、移せなかったことが失敗として分かる`TeleportTo[]`を先に使います。

どちらを使っても、行き先が床から浮いていると、出発した側へ最大1.5mほど引き戻されることがあります（v44.10）。行き先は床の高さに合わせ、着いた位置を読んで確かめておくと安心です。

## どちらの型を使うか
宣言は2つあり、違うのは引数の型だけです。`/Verse.org/SpatialMath`の方はv44.00から使え、entityや`GetGlobalTransform()`の値をそのまま渡せるので、新しいコードではこちらを使います。

## 関連
- [プレイヤーのテレポート・向き変更・スタシス](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
