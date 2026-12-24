# camera_modifier_stack

> 要約: カメラのモディファイアを順番に並べておく、スタックの型です。普段は自分で作らず、カメラが持っているスタックに追加します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
モディファイアを追加する先は、[camera_component](../camera_component/README.md)の`CameraModifiers`か、[camera_director_component](../camera_director_component/README.md)の三つのスタックです。

## 使い方
```verse
# Followは追従のモディファイア、LiftUpは上へずらすモディファイア
Camera.CameraModifiers.AddModifier(Follow)
LiftHandle := Camera.CameraModifiers.AddModifier(LiftUp)
# LiftUpだけを外す
LiftHandle.Cancel()
```

追加した順に計算されます。同じモディファイアでも、順番を入れ替えると結果が変わります。

## 動きと注意点
- `camera_modifier_stack{}`を自分で作って`Evaluate`を呼び出しても、追加したモディファイアは使われず、渡した値がそのまま返りました（v44.00）。
- 追加できるのは`modifier(camera_state)`ですが、カメラに効くのは[camera_modifier](../camera_modifier/README.md)を継承したものだけです。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Modifier stack for camera state.
camera_modifier_stack<native><public> := class(modifier_stack(camera_state)):
    # Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
    Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 渡した状態に、モディファイアを順に適用した結果を返す。カメラの側が呼び出すので、自分では呼ばない。 |

## 関連
- [camera_modifier](../camera_modifier/README.md)
- [camera_state](../camera_state/README.md)
