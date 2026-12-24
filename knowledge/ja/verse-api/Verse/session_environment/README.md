# session_environment
> 要約: 今動いているのが、制作中のセッション・プレイテスト・公開版のどれかを表す値です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
`GetSession().Environment()`で取れます。デバッグ用のボタンや文字を、公開版に出してしまう事故を防ぐのに使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 公開版でなければ成功する
IsDebugAllowed()<transacts><decides>:void =
    GetSession().Environment() <> session_environment.Live

ShowDebugText():void =
    if (IsDebugAllowed[]):
        Print("デバッグ表示")
```

「`Edit`のときだけ出す」ではなく「`Live`でなければ出す」と書くと、プレイテストでも確かめられます。V-Bucksの購入は`Edit`とプレイテストでも試せますが、公式ドキュメントによると、V-Bucksは減らず、買った権利はセッションの終わりに消えます（[Marketplace](../../UnrealEngine/Marketplace/README.md)）。

## 宣言
```verse
# Specifies what type of environment the current session is in.
session_environment<native><public> := enum:
    # The current session is in an Edit environment for an experience, such as a session started within UEFN.
    Edit
    # The current session is in a Private environment for an experience, such as a playtest.
    Private
    # The current session is in a Live environment for an experience.
    Live
```

## 値
| 値 | 説明 |
| --- | --- |
| `Edit` | UEFNから始めたセッション。 |
| `Private` | プレイテスト。 |
| `Live` | 公開版。 |

## 関連
- [デバッグ機能を公開版に出さない](../../../uefn/04_Gameplay_Platform/DebugFeaturesAndPublishSafety.md)
