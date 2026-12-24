# input_method

> 要約: プレイヤーがいま使っている入力方法（キーボードとマウス、ゲームパッド、タッチ）です。操作説明を出し分けるときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使い方
[player_input](../player_input/README.md)の`PreferredInputMethod`から読みます。プレイ中に持ち替えると変わるので、参加したときに1回読んで覚えておくのではなく、操作説明を出す直前に読みます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

KeyboardHint<localizes>:message = "Eキーで開く"
GamepadHint<localizes>:message = "ボタンを押して開く"
TouchHint<localizes>:message = "タップして開く"

GetOpenHint(Player:player)<transacts>:message =
    if (Input := GetPlayerInput[Player]):
        case (Input.PreferredInputMethod):
            input_method.Gamepad => GamepadHint
            input_method.Touch => TouchHint
            _ => KeyboardHint
    else:
        KeyboardHint
```

列挙型の値があとから増えることがあるため、`case`には`_`の分岐が必要です。つながっている機器を知りたいだけなら、[available_input_devices](../available_input_devices/README.md)を見ます。

## 宣言
```verse
# Represents the player's current preferred input method.
input_method<native><public> := enum<open>:
    KeyboardAndMouse
    Gamepad
    Touch
```

## 値
| 値 | 意味 |
| --- | --- |
| `KeyboardAndMouse` | キーボードとマウス |
| `Gamepad` | ゲームパッド |
| `Touch` | タッチ操作 |
