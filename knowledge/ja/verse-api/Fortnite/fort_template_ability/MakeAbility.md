# fort_template_ability.MakeAbility

> 要約: `fort_template_ability_effect`を生成するオーバーライド。アビリティの効果オブジェクトを作る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
MakeAbility<override>()<transacts>:fort_template_ability_effect = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
