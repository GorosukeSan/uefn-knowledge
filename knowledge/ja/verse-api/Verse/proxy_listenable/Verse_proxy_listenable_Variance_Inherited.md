# proxy_listenable.Verse_proxy_listenable_Variance_Inherited

> 要約: 型の変性（variance）を扱うためにコンパイラが内部的に使う関数。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4210}
(/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4210}`（v42.10 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 実機の対象外（v44.00）: `<private>` の内部用の関数（型の分散をコンパイラに伝えるためのもの）。

## 仕様
- 宣言は `@available {MinUploadedAtFNVersion := 4210}` 付きの `(…/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}`。`Verse_proxy_listenable_Variance` より `payload` が 1 つ多い 3 回。引数は空で、戻りにだけ `payload` が出る共変の形。UEFN 実機は未確認。

## 注意点
- `<private>` のためユーザーコードからは呼べない。
