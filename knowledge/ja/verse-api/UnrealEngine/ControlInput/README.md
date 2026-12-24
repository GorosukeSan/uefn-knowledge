# ControlInput（モジュール）

> 要約: プレイヤーの入力を受け取る、古いモジュールです。非推奨なので、`/Verse.org/Input`の同じ名前の関数を使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/ControlInput`

## 置き換え方
まず`using { /UnrealEngine.com/ControlInput }`を`using { /Verse.org/Input }`に替えます。`GetPlayerInput[]`の呼び方は変わりません。イベントの名前は変わっているので、[input_events](../input_events/README.md)の対応表を見て直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Input/Character }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

WaitForCrouch(Player:player)<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Crouch).BeginDetectEvent.Await()
```

両方の`using`を並べると、`GetPlayerInput`がどちらのものか分からなくなります。古いほうは残さずに消します。

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetPlayerInput` | 非推奨。`/Verse.org/Input`の`GetPlayerInput`を使う |

## 関連
- [player_input](../../Verse/player_input/README.md)
- [input_events](../../Verse/input_events/README.md)
