# camera_transition

> 要約: カメラ切り替えの遷移（Blend と Duration 秒）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
    @editable
    # Controls how the camera transition blends between the outgoing camera and incoming camera.
    Blend<native><public>:camera_mode_blend = external {}

    @editable
    # Sets the duration of the camera transition, in seconds.
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Blend` `@editable` | `Blend<native><public>:camera_mode_blend = external {}` | Controls how the camera transition blends between the outgoing camera and incoming camera. |
| `Duration` `@editable` | `Duration<native><public>:float = external {}` | Sets the duration of the camera transition, in seconds. |

## 挙動のまとめ
- 既定値: linear / 0.2 秒（確認済み（v44.00 実機）: `camera_transition{}` の既定 と、GetEnterTransition の既定の戻り値）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_transition{} の既定値と Blend・Duration を指定したとき` → `default=(blend=linear,duration=0.200000) set=(blend=smoothstep,duration=0.500000)`
- 片側だけ確認（v44.00 実機）: `camera_transition の Duration に -1 / 0 を入れて読む` → `negative=linear/-1.000000 zeroPop=pop/0.000000 orbitDriving=smootherstep`
