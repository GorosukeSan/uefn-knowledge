# ai_action_error_type

> 要約: ガードのNPCの行動（攻撃、ジャンプ、蘇生など）が失敗したときの理由です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
[guard_actions_component](../guard_actions_component/README.md)の行動は、`result(void, ai_action_error_type)`を返します。次の例は、攻撃を始められなかったときだけ少し待ちます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

AttackOnce(Actions:guard_actions_component, Enemy:entity)<suspends>:void =
    Attack := Actions.Attack(Enemy)
    if (Attack.GetError[] = ai_action_error_type.Disallowed):
        Sleep(1.0)
```

`Disallowed`は、始める前に断られたという意味です。攻撃は、ガードが気付いている相手にしかできません。始められなかったときは、休みなく繰り返さずに、間を空けてから試します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
# Result of a failed AI action
ai_action_error_type<native><public> := enum<open>:
    # The action has failed during its execution.
    Failure
    # The action has been canceled before completion.
    Canceled
    # The action was not allowed to start.
    Disallowed
```

## 値
| 値 | 意味 |
| --- | --- |
| `Failure` | 始めたが、途中で失敗した |
| `Canceled` | 終わる前に取り消された |
| `Disallowed` | 始めることを認められなかった |

## 関連
- [guard_actions_component](../guard_actions_component/README.md)
