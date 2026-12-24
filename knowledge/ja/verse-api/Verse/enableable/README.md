# enableable
> 要約: 「有効・無効を切り替えられる物」に共通のinterfaceです。種類の違う物を、まとめて止めたり動かしたりできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
カットシーンの間だけ、触れる物も自作の仕掛けも全部止める例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

stage_pauser := class:
    # 止めた物。もともと無効だった物は入れない
    var Paused:[]enableable = array{}

    Pause(Targets:[]enableable):void =
        for (Target : Targets, Target.IsEnabled[]):
            # 2回続けて呼ばれても、先に止めた物を忘れない
            set Paused += array{Target}
            Target.Disable()

    Resume():void =
        for (Target : Paused):
            Target.Enable()
        set Paused = array{}
```

自作のcomponentにもこのinterfaceを実装しておくと、標準の物と同じ配列に入れられます。種類ごとに別の処理を書かずに済みます。

## 動きと注意点
標準の型では、`interactable_component`などのcomponent、[text_channel](../text_channel/README.md)、[map_layer](../../Fortnite/map_layer/README.md)、一部のデバイスが実装しています。すべてのデバイスではないので、配列に入れようとして型エラーになったら、そのデバイスは別に`Disable()`を呼びます。

無効の物をもう一度`Disable`しても、問題ありません（v44.00）。元から止めてあった物まで`Enable`で動き出すのを避けたいなら、止める前に`IsEnabled[]`で有効だった物だけを覚えておきます。

## 宣言
```verse
# Implemented by classes whose instances can be enabled and disabled.
enableable<native><public> := interface<public>:
    # Enable this object.
    Enable<public>():void

    # Disable this object.
    Disable<public>():void

    # Succeeds if the object is enabled, fails if it’s disabled.
    IsEnabled<public>()<transacts><decides>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `IsEnabled` | 有効なら成功する。 |
