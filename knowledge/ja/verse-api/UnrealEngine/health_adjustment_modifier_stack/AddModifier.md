# health_adjustment_modifier_stack.AddModifier

> 要約: modifier を積む。返り値の cancelable で外せる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
AddModifier<override>(Modifier:modifier(health_adjustment_entry))<transacts>:cancelable = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `空の stack / ×2 と ×3 を積む / 片方ずつ Cancel して HealthDelta 10 を Evaluate` → `empty=10.000000 x2,x3=60.000000 afterCancelX2=30.000000 afterCancelAll=10.000000`

## 例
```verse
using { /UnrealEngine.com/HealthPipeline }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

addmodifier_example := class(health_adjustment_modifier){}

Add(Stack:health_adjustment_modifier_stack)<transacts>:cancelable =
    # 返る cancelable で外せる
    Stack.AddModifier(addmodifier_example{})
```
