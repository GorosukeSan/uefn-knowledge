# has_tags.ContainsTag

> 要約: その型（またはその子クラス）の tag が 1 個でもあれば成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
# Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
ContainsTag<native_callable><public>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `子クラスの tag だけ / 親クラスの tag だけを持つ entity で ContainsTag（親・子・tag 自身）` → `childOnly: parent?=t child?=t | parentOnly: parent?=t child?=f | baseTag?=t`
- 片側だけ確認（v44.00 実機）: `tag の無い entity で ContainsTag` → `empty=f`

## 例
```verse
using { /Verse.org/Simulation/Tags }
using { /Verse.org/Simulation }

quest_item_tag := class(tag){}

IsQuestItem(Target:has_tags)<reads><decides>:void =
    Target.ContainsTag[quest_item_tag]
```
