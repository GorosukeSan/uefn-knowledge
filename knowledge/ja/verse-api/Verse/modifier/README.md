# modifier
> 要約: 値を受け取り、変えた値を返す「補正」の決まった形です。攻撃力を1.5倍にする、最後に5足す、といった1つ1つをこの形で作ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
装備や状態異常で値が変わるゲームでは、`if`で全部を書くと、組み合わせが増えるほど読めなくなります。補正を1つずつクラスにして[modifier_stack](../modifier_stack/README.md)に積めば、付けた順に計算され、外すのも1つずつできます。

体力用の[health_adjustment_modifier](../../UnrealEngine/health_adjustment_modifier/README.md)も、これを継承した型です。補正が1種類しか無いなら、普通の変数と掛け算で十分です。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Verse }

scale_modifier := class(modifier(float)):
    Scale:float = 1.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue * Scale

add_modifier := class(modifier(float)):
    Bonus:float = 0.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue + Bonus

# 攻撃力 10 を 1.5 倍してから 5 足す。結果は 20
GetAttack()<transacts>:float =
    Sword := scale_modifier{Scale := 1.5}
    Ring := add_modifier{Bonus := 5.0}
    Ring.Evaluate(Sword.Evaluate(10.0))
```

`Evaluate`は`<reads>`なので、中で変数を書き換えられません。「3回使ったら切れる」のような回数は、呼ぶ側で数えます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Implemented by classes to provide a method for modification evaluation.
modifier<native><public>(t:type) := interface<computes>:
    (/Verse.org/Verse/modifier:)Verse_modifier_Variance<private>(:t):tuple(t) = external {}

    Evaluate<native_callable><public>(InValue:t)<reads>:t
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 値を受け取り、変えた値を返す。 |
| `Verse_modifier_Variance` | エンジンの内部用。呼べない。 |
