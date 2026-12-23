# has_tags.ContainsAnyTag

> 要約: 配列のどれか 1 つの型が見つかれば成功。空の配列なら失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
ContainsAnyTag<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a と child を持つ entity で ContainsAnyTag[b,c] / [c,parent] / []` → `bc=fail c+parent=ok empty=fail`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

fire_tag := class(tag){}
ice_tag := class(tag){}

HasElement(Target:has_tags)<reads><decides>:void =
    Target.ContainsAnyTag[array{fire_tag, ice_tag}]
```
