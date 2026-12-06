# fort_template_ability_effect_component.OnEndUse

> 要約: アビリティ効果の使用終了時に呼ばれるオーバーライド（`<final>`）。終了理由を`?cancel_reason`で受け取る。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Abilities`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
OnEndUse<override><native><final>(Reason:?cancel_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない
