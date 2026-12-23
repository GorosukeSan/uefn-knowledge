# Verse.Join

> 要約: 配列の要素を区切り文字でつなぐ。string 版（`<computes>`）と message 版（`<transacts>`、v41.00 以降）がある。区切りは要素の間にだけ入り、先頭にも末尾にも付かない。空配列は空文字、要素 1 つは区切りなしでその要素。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
# Makes a `message` by concatenating `Separator` between the elements of `Messages`.
Join<native><public>(Messages:[]message, Separator:message)<transacts>:message

# Makes a `string` by concatenating `Separator` between the elements of `Strings`.
Join<native><public>(Strings:[]string, Separator:string)<computes><predicts>:string
```

- オーバーロード: 2 個

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join({"a","b","c"}, ", ") / 空 / 1 個` → `a, b, c||x`
- 確認済み（v44.00 実機、+ でつないだものとの一致）: `Join・Concatenate を + でつないだものと比べる。ToDiagnostic と文字列への埋め込み` → `join=1 joinLen=5 concat=1 one=1 empty=0`

## 例
```verse
Csv(A:[]int)<computes>:string = Join(for (X : A) { ToString(X) }, ",")
```
