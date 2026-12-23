# fort_template_ability.MakeContext

> 要約: `ability_context`を生成するオーバーライド。アビリティのコンテキストを作る。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
MakeContext<override>()<transacts>:ability_context = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 確認済み（v44.00 実機、Use の戻り値と、開始・終了イベントの数）: `AbilityElements が空 / 0.5 秒の span 1 つ の fort_template_ability を MakeContext の文脈で Use` → 空: CanUse は成功するが Use は none（イベントも 0）。span あり: Use は some、ActiveEffects 1 → 0、BeginUseEvent 1・EndUseEvent 1
