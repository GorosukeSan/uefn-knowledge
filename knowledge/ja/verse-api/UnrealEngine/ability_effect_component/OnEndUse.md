# ability_effect_component.OnEndUse

> 要約: 効果が終わったときに呼ばれる（理由付き）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Abilities`

## 宣言
```verse
OnEndUse<native><protected>(Reason:?cancel_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Use → 効果 entity を RemoveFromParent したときの OnEndUse の理由` → `afterEffectEntityRemoved: active=0 log=`
