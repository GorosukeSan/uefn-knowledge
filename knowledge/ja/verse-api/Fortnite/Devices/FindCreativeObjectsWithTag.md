# Devices.FindCreativeObjectsWithTag

> 要約: entityから、タグの付いたデバイスやpropを探します。Scene Graphのcomponentからデバイスを使いたいときの入口です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
componentの中では、`creative_device`のように`FindCreativeObjectsWithTag`をそのまま呼べません。代わりに、自分のentityから呼びます。デバイスの中で探す場合は[creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md)を使います。

## 使い方
次の例は、ラウンドが始まると、タグの付いたバリアをすべて開けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

event_gate_tag := class(tag){}

open_gates_component := class<final_super>(component):

    var Subscriptions:[]cancelable = array{}

    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set Subscriptions = array{Manager.SubscribeRoundStarted(OpenGates)}

    OnEndSimulation<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    # ラウンドが始まると呼ばれる
    OpenGates()<suspends>:void =
        for (Object : Entity.FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
            Gate.Disable()
```

`OnSimulate`の先頭で直接`Disable`を呼ばないのは、始まった直後だとデバイスの準備が終わっておらず、呼んでも効かないことがあるためです。`SubscribeRoundStarted`に渡した関数の中なら動きます（[デバイスを動かす起点](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md)）。

タグを付けるのは、レベルに置いたデバイスの方です。見つかる物は[creative_object_interface](../creative_object_interface/README.md)なので、`barrier_device[Object]`で変換してから使います。

## 動きと注意点
- シーンに入っていないentityから呼ぶと、何も見つかりません。
- 一つも見つからなくても失敗にはならず、`for`が0回で終わります。タグの付け忘れに気付けるように、数を数えておくと安心です。
- 値（`event_gate_tag{}`）を渡す形は非推奨です。型を渡します。

## 宣言
```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `entity` that is not in the scene.
(InEntity:entity).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```
