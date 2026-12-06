# fort_character.IsDownButNotOut

> 要約: `fort_character` が「ダウン状態（Down But Not Out）」なら成功する（`<decides>`）。この状態では一定時間、チームメイトが蘇生できる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Succeeds if this `fort_character` is in the 'Down But Not Out' state. In this state the character is down but can still be revived by teammates for a period of time.
IsDownButNotOut<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
