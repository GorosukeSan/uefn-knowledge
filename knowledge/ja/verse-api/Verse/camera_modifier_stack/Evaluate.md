# camera_modifier_stack.Evaluate

> 要約: スタックの modifier を順に通した camera_state を返す。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 挙動のまとめ
- Verse で作った `camera_modifier_stack{}` では、積んだ modifier を無視して入力を返した（v44.00）。
- `<reads>`、`<native><override>`。

## 実機での挙動
- v44.00: `空 → +100 と +10 を積む → 1 つ目を Cancel（入力 Up=1）` → `empty=(L=0.000000,U=1.000000,F=0.000000) two=(L=0.000000,U=1.000000,F=0.000000) afterCancelFirst=(L=0.000000,U=1.000000,F=0.000000)`
- v44.00: `Up+100 を camera_modifier_stack{} / modifier_stack(camera_state){} / component の CameraModifiers に積んで Evaluate（入力 Up=1）` → `cameraStack=1.000000 genericStack=101.000000 componentStack=2100.000000`
- v44.00: `+1 → ×10 と ×10 → +1 の順で積んで Evaluate（入力 Up=1。積んだ順に通るなら 20 / 11）` → `shiftThenScale=20.000000 scaleThenShift=11.000000`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Preview(Stack:camera_modifier_stack, Source:camera_state)<reads>:camera_state =
    # スタックのすべての modifier を順に通した camera_state
    Stack.Evaluate(Source)
```
