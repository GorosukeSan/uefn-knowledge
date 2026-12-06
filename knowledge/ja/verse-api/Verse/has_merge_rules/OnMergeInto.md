# has_merge_rules.OnMergeInto

> 要約: 合流が実際に起きたときに呼ばれる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自分側に has_merge_rules を付けて MergeInto → OnMergeInto の量` → `ok OnMergeInto amount=2`
