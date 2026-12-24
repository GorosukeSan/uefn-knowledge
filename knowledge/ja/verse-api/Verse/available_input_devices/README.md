# available_input_devices

> 要約: プレイヤーの手元で、パッド・キーボード・マウス・タッチのどれが使えるかを`logic`でまとめた構造体です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使いどころ
[player_input](../player_input/README.md)の`AvailableInputDevices`から読みます。「パッドがつながっている人にだけ、パッドの操作一覧を出す」のように、使える物に合わせて選択肢を出すときに使います。

今どれで操作しているかを知りたいなら、こちらではなく[PreferredInputMethod](../input_method/README.md)です。パッドをつないだままキーボードで遊ぶ人もいるので、「Eキーを押す」のような案内を選ぶ用途には向きません。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# 設定画面に「パッドの操作一覧」を出してよければ成功する
ShouldListGamepad<public>(Player:player)<transacts><decides>:void =
    Input := GetPlayerInput[Player]
    Input.AvailableInputDevices.Gamepad?

# 指で押せる大きいボタンに切り替えてよければ成功する
ShouldUseLargeButtons<public>(Player:player)<transacts><decides>:void =
    Input := GetPlayerInput[Player]
    Input.AvailableInputDevices.Touch?
    # タッチ対応の端末でも、パッドで遊んでいる間は要らない
    Input.PreferredInputMethod = input_method.Touch
```

表示する直前に読んでください。遊んでいる途中でパッドをつないだり外したりすると、値が変わります。

`GetPlayerInput[]`は参加した直後に失敗することがあります。そのときは2つの関数も失敗するので、呼ぶ側は普通の表示のままにしておきます。

## 動きと注意点
すべてが「つながっているか」を表すわけではありません。

| フィールド | 値の意味 |
| --- | --- |
| `Gamepad` | つなぐと`true`、外すと`false`に変わる |
| `Keyboard`、`Mouse` | デスクトップではいつも`true`。実際につながっているかは分からない |
| `Touch` | タッチ対応の端末かどうか。遊んでいる途中では変わらない |

v44.00より前は、コンソールとモバイルでも`Keyboard`と`Mouse`が`true`になる不具合がありました。

## 宣言
```verse
# Flags for input devices currently available to the player. Updates at runtime as devices connect or disconnect. `Touch` is a platform capability and does not change during a session. On desktop, `Keyboard` and `Mouse` report the platform's capability and are always true.
available_input_devices<native><public> := struct:
    Gamepad<native><public>:logic = external {}

    Keyboard<native><public>:logic = external {}

    Mouse<native><public>:logic = external {}

    Touch<native><public>:logic = external {}
```

## 関連
- [input_method](../input_method/README.md)
- [タッチ操作のUI](../../../uefn/03_UI_Presentation/TouchInputUI.md)
