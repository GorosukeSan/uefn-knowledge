# fort_ability_point

> 要約: 能力の決まった時刻に、自分のVerseを1回だけ動かす要素です。派生クラスを作って`AbilityPoint`に処理を書きます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
構えてから0.3秒後に得点を入れる、周りの扉を開ける、といった、用意された要素に無いことをする場合に使います。続いている間の処理なら[fort_ability_span](../fort_ability_span/README.md)を選びます。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Abilities }
using { /UnrealEngine.com/Abilities }
using { /Verse.org/Simulation }

announce_point := class<concrete>(fort_ability_point):

    @editable
    Text:string = "ドン！"

    AbilityPoint<override>(AbilityEffect:ability_effect_component)<suspends>:void =
        Print(Text)

    Cancel<override>()<transacts>:void = {}
```

`Cancel`も自分で書かないとコンパイルが通りません。書くことが無ければ、例のように空にします。

できたクラスは`set Ability.AbilityElements = array{announce_point{Time := 0.3}}`のように[fort_template_ability](../fort_template_ability/README.md)へ入れます。この型自体を入れても何も起きません。

## 動きと注意点
`Time := 0.3`にすると、0.30秒の所で1回呼ばれました（v44.00）。動くのはサーバー側です。

`AbilityPoint`の中で待っている間に能力が終わると、待ちごと取り消されます。能力が終わっても続けたい処理は、`spawn`で切り離しておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic at one moment of the ability timeline, on the server. Subclass it and override AbilityPoint, then add the subclass to an ability. Do not add fort_ability_point itself: it does nothing on its own.
fort_ability_point<native><public> := class(fort_ability_timeline_element_point):
    # Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `AbilityPoint` | `Time`になったときに呼ばれます。引数は、今働いている効果のcomponentです。 |
