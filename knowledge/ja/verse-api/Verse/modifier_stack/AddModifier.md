# modifier_stack.AddModifier

> 要約: modifier をスタックの最後に加える（既存のものの後で評価される）。外すための cancelable を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Add a Modifier to the end of the stack, so it is evaluated after all existing modifiers.
# Returns a cancelable which can be used to remove Modifier from the stack.
AddModifier<public>(Modifier:modifier(t))<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `+1 → ×2 の順に積んで 3 を評価、+1 を Cancel（2 回）` → `add1_then_mul2(3)=8 afterCancelAdd=6 cancelTwice=6`

## 例
```verse
using { /Verse.org/Simulation }

double_modifier := class(modifier(float)):
    Evaluate<override>(InValue:float)<reads>:float = InValue * 2.0

AddDouble(Stack:modifier_stack(float))<transacts>:cancelable =
    # 返る cancelable で外せる
    Stack.AddModifier(double_modifier{})
```
