# entity.ContainsAnyTag

> 要約: 配列の型のどれかが付いていれば成功。空の配列なら失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a だけ付いた entity で ContainsAnyTag（空 / a,b / b,c）` → `empty=fail ab=ok bc=fail`
- 確認済み（v44.00 実機、互いの結果と、親からの FindDescendantEntitiesWithTag の件数が一致）: `ContainsTag / ContainsAnyTag / ContainsAllTags と、親からの FindDescendantEntitiesWithTag・外した後の数を比べる` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## 仕様
- ContainsAllTags とは空配列の結果が逆（Any は失敗、All は成功）。UEFN 実機の記録の `empty=fail` と合う。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# どちらかが付いていれば成功
HasEither(E:entity)<decides><reads>:void =
    E.ContainsAnyTag[array{marker_tag, special_tag}]

# どれも付いていない
HasNone(E:entity)<decides><reads>:void =
    not E.ContainsAnyTag[array{marker_tag, special_tag}]
```
