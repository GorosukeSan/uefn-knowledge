# entity.ContainsAllTags

> 要約: 配列の型が全部付いていれば成功。空の配列なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a だけ付いた entity で ContainsAllTags（空 / a / a,b）` → `empty=ok a=ok ab=fail`
- 確認済み（v44.00 実機、互いの結果と、親からの FindDescendantEntitiesWithTag の件数が一致）: `ContainsTag / ContainsAnyTag / ContainsAllTags と、親からの FindDescendantEntitiesWithTag・外した後の数を比べる` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# 2 つとも付いているか
HasBoth(E:entity)<decides><reads>:void =
    E.ContainsAllTags[array{marker_tag, special_tag}]
```
