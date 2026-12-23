# entity.ContainsTag

> 要約: 指定した型（と派生）の tag が 1 つでも付いていれば成功。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a を付けた entity で ContainsTag（a / 基底 tag / b）` → `a=ok base=ok b=fail`
- 確認済み（v44.00 実機、互いの結果と、親からの FindDescendantEntitiesWithTag の件数が一致）: `ContainsTag / ContainsAnyTag / ContainsAllTags と、親からの FindDescendantEntitiesWithTag・外した後の数を比べる` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## 仕様
- 派生のタグは基底型の問い合わせにも一致する（UEFN 実機の記録の `base=ok` と合う）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

IsMark(E:entity)<decides><reads>:void =
    E.ContainsTag[marker_tag]

# 条件に使う（not で「付いていない」）
NeedsMark(E:entity):logic =
    if (not E.ContainsTag[marker_tag]):
        true
    else:
        false
```
