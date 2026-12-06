# persona_component.SetVoice

> 要約: ペルソナの声（`voice_model`）を設定する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
