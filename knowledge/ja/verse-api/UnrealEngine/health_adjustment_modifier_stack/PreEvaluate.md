# health_adjustment_modifier_stack.PreEvaluate

> 要約: 積んだ modifier に Context / Target / Pool を渡す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/HealthPipeline`

## 宣言
```verse
PreEvaluate<public>(InContext:?health_adjustment_context, InTarget:?entity, InPool:?health_pool_entry)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `stack に積んだ modifier の、stack.PreEvaluate 後の Context / Target / Pool` → `modAfterStackPre: ctx=set target=set pool=set`
