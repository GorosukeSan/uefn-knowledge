# persona_component.SetPersonality

> 要約: persona の性格（AI への指示）を設定する。設定できなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetPersonality[文章] / [空]、Personality を Localize` → `set=ok empty=ok field=[]`
