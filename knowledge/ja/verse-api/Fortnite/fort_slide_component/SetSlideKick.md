# fort_slide_component.SetSlideKick

> 要約: SlideKick を設定する（公開フィールド SlideKick で読める）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetSlideKick<native><public>(NewSlideKick:logic)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_slide_component.SetSlideKick(false) → SlideKick を読み返す → 戻す` → `before=t afterSet=f restored=t`
