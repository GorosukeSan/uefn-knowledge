# modifier_stack

> 要約: 値の補正（[modifier](../modifier/README.md)）を順番に積んでおき、まとめて計算する入れ物です。装備や一時的な強化を、付けたり外したりする値に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
攻撃力を直接書き換えると、強化が切れたときに「元の値」へ戻すのが難しくなります。スタックなら元の値はそのままで、切れた補正だけを外せば正しい値に戻ります。

体力のダメージ計算とカメラには、専用のスタックがはじめから用意されています。そちらは自分で作らず、[health_adjustment_modifier_stack](../../UnrealEngine/health_adjustment_modifier_stack/README.md)や[camera_modifier_stack](../camera_modifier_stack/README.md)に足します。

## 使い方
装備で足し、アイテムで倍にする攻撃力の例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

flat_bonus<public> := class(modifier(float)):
    Amount<public>:float = 0.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue + Amount

multiplier_bonus<public> := class(modifier(float)):
    Rate<public>:float = 1.0

    Evaluate<override>(InValue:float)<reads>:float =
        InValue * Rate

attack_stats_component<public> := class<final_super>(component):
    @editable
    BaseAttack<public>:float = 10.0

    # 足し算と掛け算を分けて、付けた順番で結果が変わらないようにする
    FlatBonuses<public>:modifier_stack(float) = modifier_stack(float){}
    Multipliers<public>:modifier_stack(float) = modifier_stack(float){}

    GetAttack<public>()<reads>:float =
        Multipliers.Evaluate(FlatBonuses.Evaluate(BaseAttack))

    # Seconds 秒だけ攻撃力を Rate 倍にする。途中で打ち切られても元に戻る
    HoldMultiplier<public>(Rate:float, Seconds:float)<suspends>:void =
        Buff := Multipliers.AddModifier(multiplier_bonus{Rate := Rate})
        defer:
            Buff.Cancel()
        Sleep(Seconds)
```

剣を持ったら`Handle := FlatBonuses.AddModifier(flat_bonus{Amount := 5.0})`と積み、手放したら`Handle.Cancel()`で外します。強化のアイテムは、使った側が`HoldMultiplier(1.5, 10.0)`を呼びます。続けて2個使うと2つとも積まれて2.25倍になり、それぞれの時間で切れます。

値が要るときは、いつも`GetAttack()`で計算し直します。結果を変数に取っておくと、補正が切れたことに気付けません。

## 動きと注意点
### 順番で結果が変わる
積んだ順に、前の結果を受け取って計算します。v44.00で3に「1足す」→「2倍」を積むと8でした。順番が逆なら7です。

新しい補正は必ず最後に入り、途中や先頭には入れられません。サンプルのようにスタックを分けて決まった順で通すと、いつ付けても「足してから掛ける」になります。1つのスタックで順番を変えたいときは、後ろにしたい物を`Cancel`して、積み直します。

### そのほか
- 何も積んでいなければ、渡した値がそのまま返ります。
- 同じ補正を2回`Cancel`しても、ほかの補正には影響しません（v44.00）。
- スタックも`modifier`の1つなので、別のスタックに積めます。
- `AddModifier`は`<transacts>`なので、失敗した`if`の条件の中で呼ぶと、積んだこともロールバックされます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Modifier stacks provide an ordered application of modifiers.
modifier_stack<native><public>(t:type) := class(modifier(t)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance_Inherited<private>(:t):tuple(t) = external {}

    (/Verse.org/Verse/modifier_stack:)Verse_modifier_stack_Variance<private>(:t, :t, :t, :t, :t):tuple(t, t, t, t, t) = external {}

    # Returns a t which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<override>(InValue:t)<reads>:t = external {}

    # Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
    # Returns a cancelable which can be used to remove Modifier from the stack.
    AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddModifier` | 最後に積む。戻り値の`Cancel()`で外せる。 |
| `Evaluate` | 渡した値を、積んだ順に全部通した結果を返す。スタックの中身は変わらない。 |

## 関連
- [cancelable](../cancelable/README.md)
