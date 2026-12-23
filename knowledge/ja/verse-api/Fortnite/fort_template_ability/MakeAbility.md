# fort_template_ability.MakeAbility

> 要約: `fort_template_ability_effect`を生成するオーバーライド。アビリティの効果オブジェクトを作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `AbilityElements が空の fort_template_ability: MakeAbility の AbilityComponent の型 → Use → ActiveEffects → 0.5 秒後 → Cancel` → `component=template used=none active=0->0 log=[] cancel=none active=0 log=[]`
- 片側だけ確認（v44.00 実機）: `AbilityElements が空 / 0.5 秒の span 1 つ の fort_template_ability を MakeContext の文脈で Use` → 空: CanUse は成功するが Use は none（イベントも 0）。span あり: Use は some、ActiveEffects 1 → 0、BeginUseEvent 1・EndUseEvent 1
