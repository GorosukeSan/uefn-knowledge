# has_tags.ContainsAllTags

> 要約: 配列のすべての型が見つかれば成功。空の配列なら成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
ContainsAllTags<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a と child を持つ entity で ContainsAllTags[a,b] / [a,parent] / []` → `ab=fail a+parent=ok empty=ok`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

fire_tag := class(tag){}
ice_tag := class(tag){}

HasBoth(Target:has_tags)<reads><decides>:void =
    # 両方の型がそろっているときだけ成功する
    Target.ContainsAllTags[array{fire_tag, ice_tag}]
```
