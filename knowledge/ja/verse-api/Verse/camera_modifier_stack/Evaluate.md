# camera_modifier_stack.Evaluate

> 要約: スタックの modifier を順に通した camera_state を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Returns a camera_state which is the input evaluated against each modifier in the stack, executed in stack order.
Evaluate<native><override>(InValue:camera_state)<reads>:camera_state
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空 → +100 と +10 を積む → 1 つ目を Cancel（入力 Up=1）` → `empty=(L=0.000000,U=1.000000,F=0.000000) two=(L=0.000000,U=1.000000,F=0.000000) afterCancelFirst=(L=0.000000,U=1.000000,F=0.000000)`
