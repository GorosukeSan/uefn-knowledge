# creative_device.FindCreativeObjectsWithTag

> 要約: 指定した型のタグが付いたデバイスや小道具を、レベルの中から順に取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
同じ役割のデバイスがたくさんあって、`@editable`の配列に1台ずつ入れるのが大変なときに使います。レベル側でタグを付けておけば、数が増えてもコードと設定はそのままです。相手が1台か2台で決まっているなら、`@editable`で直接指定する方が、入れ忘れに気付きやすくなります。

## 使い方
`tag`を継承した空のクラスを作り、探したいデバイスにそのタグを付けます。返ってくるのは`creative_object_interface`なので、`barrier_device[Object]`のように目的の型へキャストしてから使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /UnrealEngine.com/Temporary/Diagnostics }

gate_tag := class(tag){}

gate_tag_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{OpenButton.InteractedWithEvent.Subscribe(OnOpenPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpenPressed(Agent:agent):void =
        var OpenedCount:int = 0
        for (Object : FindCreativeObjectsWithTag(gate_tag), Gate := barrier_device[Object]):
            Gate.Disable()
            set OpenedCount += 1
        Print("開けた門の数: {OpenedCount}")
```

キャストは`for`の条件に書いています。同じタグが小道具などに付いていても、バリアではない物は飛ばされるだけで、残りの処理は続きます。開いた数を数えているのは、0のときに「タグの付け忘れ」だと分かるようにするためです。タグを付け忘れてもビルドは通るので、実行して初めて気付くことになります。

## 動きと注意点
- 返り値は`generator`で、`Length`もインデックスもありません。数や先頭の1つが欲しい場合は、`for`で配列にしてから使います（[配列とgenerator](../../../uefn/01_VerseLanguage/MutabilityAndContainers.md)）。
- 実行中に`AddTag`で付けたタグも見つかりました（v44.00）。
- 呼べるのは、レベルに置かれて動いているデバイスからです。`gate_tag_device{}`のようにコードで作っただけのオブジェクトから呼んでも、何も見つかりません。
- 引数には、タグの型（`gate_tag`）を渡します。値（`gate_tag{}`）を渡す形は非推奨です。
- 開始直後は、相手がまだ見つからないことがあります。少し待って探し直す書き方は[デバイスの探し方と配置](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md)にあります。

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```
