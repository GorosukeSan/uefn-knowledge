# Temporary.SortBy

> 要約: 比較関数（A を B より前に置くなら成功）で配列を並べ替えた新しい配列を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary`

## 宣言
```verse
# Stably sort `Array` using `Less` where `Less` succeeding indicates `Left` should precede `Right`
SortBy<native><public>((Array:[]t, Less:type {_(:t, :t)<computes><decides>:void}) where t:type)<computes>:[]t
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SortBy({3,1,2,1}, A < B)` → `[1,1,2,3]`
