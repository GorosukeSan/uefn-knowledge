# fort_ability_span

> 要約: 能力の「ここからここまで」の始まりと終わりで、自分のVerseを動かす要素です。派生クラスで2つの関数を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
盾を出してからしまう、ドアを開けてから閉める、のように、始めたことを必ず片付けたい処理に使います。1回だけなら[fort_ability_point](../fort_ability_point/README.md)の方が短く書けます。

## 使い方
光を出して、能力が終わったら消す要素です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Simulation }

light_span := class(fort_ability_span):

    Light:customizable_light_device

    AbilitySpanStarted<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Light.TurnOn()

    AbilitySpanStopped<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Light.TurnOff()

    Cancel<override>()<transacts>:void = {}
```

`Cancel`も書かないとコンパイルが通りません。使うときは`BeginTime`と`EndTime`を付けて[fort_template_ability](../fort_template_ability/README.md)の`AbilityElements`へ入れます。この型自体を入れても何も起きません。

## 動きと注意点
0.2〜0.6秒の要素では、`AbilitySpanStarted`が0.20秒、`AbilitySpanStopped`が0.60秒に呼ばれました。`BeginTime`が0なら、呼ばれるのは`Use`の次のフレームです（v44.10）。`AbilitySpanStarted`の中でまだ待っていても、終わりが来ると先に取り消されます（v44.00）。

途中で能力を`Cancel`すると、その呼び出しの中で`AbilitySpanStopped`が呼ばれます。5秒の要素を0.5秒で取り消して確かめました（v44.00）。片付けはこちらに書けば漏れません。

`AbilitySpanStopped`の中で長く待つと、能力が終わった時点で取り消されます。待たずに片付けるか、`spawn`で切り離します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic over a window of the ability timeline, on the server. Subclass it and override AbilitySpanStarted and AbilitySpanStopped, then add the subclass to an ability. Do not add fort_ability_span itself: it does nothing on its own.
fort_ability_span<native><public> := class(fort_ability_timeline_element_span):
    # Called when the timeline reaches BeginTime. Canceled when the span stops if it is still running; work started with `spawn` keeps running.
    AbilitySpanStarted<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}

    # Called when the timeline reaches EndTime, or when the ability ends first (including for an EndTime of Inf). Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilitySpanStopped<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `AbilitySpanStarted` | `BeginTime`になったときに呼ばれます。 |
| `AbilitySpanStopped` | `EndTime`になったとき、または能力が先に終わったときに呼ばれます。 |
