# Character（モジュール）

> 要約: Fortniteがもともと持っている操作（ジャンプ、ダッシュ、射撃など）の入力アクションが入ったモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Input/Character`

## 使い方
[player_input](../../Verse/player_input/README.md)の`GetInputEvents`に渡すと、そのプレイヤーがボタンを押したかどうかを受け取れます。キーの割り当てを変えている人でも、「ジャンプのボタン」として届きます。

次の例は、プレイヤーがジャンプのボタンを押すまで待ちます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Input/Character }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

WaitForJump(Player:player)<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Jump).BeginDetectEvent.Await()
```

## 動きと注意点
- `Move`の値は`vector3`で、倒した向きと強さが入ります。ほかは`logic`です。
- 名前が`Mapping`で終わる3つは、`AddInputMapping`に渡す`input_mapping`です。
- 自分で決めたキーを使いたいときは、入力アクションのアセットを作ります（[入力の割り当て](../../../uefn/03_UI_Presentation/MenuInputMapping.md)）。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `Move` | `input_action(vector3)` | 移動 |
| `Jump` | `input_action(logic)` | ジャンプ |
| `Crouch` | `input_action(logic)` | しゃがみ |
| `Sprint` | `input_action(logic)` | ダッシュ |
| `Interact` | `input_action(logic)` | インタラクト |
| `WeaponPrimary` | `input_action(logic)` | 武器のメイン操作 |
| `WeaponSecondary` | `input_action(logic)` | 武器のサブ操作 |
| `Reload` | `input_action(logic)` | リロード |
| `TraversalMapping` | `input_mapping` | 移動系の操作のまとまり |
| `RangedWeaponMapping` | `input_mapping` | 遠距離武器の操作のまとまり |
| `InteractMapping` | `input_mapping` | インタラクトの操作のまとまり |

## 関連
- [player_input](../../Verse/player_input/README.md)
- [input_events](../../Verse/input_events/README.md)
