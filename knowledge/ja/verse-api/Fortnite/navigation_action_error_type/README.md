# navigation_action_error_type

> 要約: NPCが目的地に着けなかったときの理由です。[npc_actions_component](../npc_actions_component/README.md)の`NavigateTo`が失敗したときに返ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI`

## 使い方
次の例は、道が無いときだけ、別の場所へ向かわせます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

GoToWithFallback(Actions:npc_actions_component, Goal:vector3, Fallback:vector3)<suspends>:void =
    Move := Actions.NavigateTo(MakeNavigationTarget(Goal))
    if (Reason := Move.GetError[]):
        case (Reason):
            navigation_action_error_type.Unreachable =>
                Actions.NavigateTo(MakeNavigationTarget(Fallback))
            _ =>
                Print("着けなかった")
```

`_`には、途中で別の行動に移った（`Interrupted`）ときも入ります。割り込まれたのを無視したいなら、`Interrupted`の行を分けて書きます。

## 動きと注意点
値が増えることのある列挙型なので、`case`には`_`の行を付けます。無いと、上のような普通の関数ではコンパイルエラー（V3512）になります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3900}
navigation_action_error_type<native><public> := enum<open>:
    # The navigation request is invalid.
    Invalid
    # Navigation has been interrupted before completion.
    Interrupted
    # The navigating agent is blocked.
    Blocked
    # The destination cannot be reached.
    Unreachable
```

## 値
| 値 | 意味 |
| --- | --- |
| `Invalid` | 渡した目的地が正しくない |
| `Interrupted` | 途中で止められた |
| `Blocked` | 何かにつかえた |
| `Unreachable` | 目的地まで行ける道が無い |

## 関連
- [navigation_action_success_type](../navigation_action_success_type/README.md)
- [npc_actions_component](../npc_actions_component/README.md)
