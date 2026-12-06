# available_input_devices

> 要約: プレイヤーが現在使える入力デバイス（ゲームパッド、キーボード、マウス、タッチ）のフラグ構造体。実行中に更新される。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Flags for input devices currently available to the player. Updates at runtime as devices connect or disconnect. `Touch` is a platform capability and does not change during a session. On desktop, `Keyboard` and `Mouse` report the platform's capability and are always true.
available_input_devices<native><public> := struct:
```

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Gamepad` | `Gamepad<native><public>:logic = external {}` |  |
| `Keyboard` | `Keyboard<native><public>:logic = external {}` |  |
| `Mouse` | `Mouse<native><public>:logic = external {}` |  |
| `Touch` | `Touch<native><public>:logic = external {}` |  |
