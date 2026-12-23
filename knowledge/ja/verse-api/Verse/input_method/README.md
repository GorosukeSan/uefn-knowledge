# input_method

> 要約: プレイヤーが現在好んでいる入力方法を表す列挙型（`enum<open>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input`

## 宣言
```verse
# Represents the player's current preferred input method.
input_method<native><public> := enum<open>:
    KeyboardAndMouse
    Gamepad
    Touch
```

## 仕様
- digest の説明: プレイヤーが現在好んでいる入力方法。キーボード/マウス、ゲームパッド、タッチを切り替えると更新される。

## 例
```verse
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

IsTouch(I:player_input):logic =
    case (I.PreferredInputMethod):
        input_method.Touch => true
        _ => false
```
