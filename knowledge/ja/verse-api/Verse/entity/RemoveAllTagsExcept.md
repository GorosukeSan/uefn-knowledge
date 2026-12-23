# entity.RemoveAllTagsExcept

> 要約: 指定した型（配列なら そのどれか）以外の tag を全部外す。1 つも外れなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

# Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a,b,c から RemoveAllTagsExcept[probe_tag_a] を 2 回` → `single=ok a=t b=f again=fail`
- 片側だけ確認（v44.00 実機）: `a,b,c から RemoveAllTagsExcept[array{a, b}]` → `arr=ok a=t b=t c=f`
- 確認済み（v44.00 実機、互いの結果と、親からの FindDescendantEntitiesWithTag の件数が一致）: `ContainsTag / ContainsAnyTag / ContainsAllTags と、親からの FindDescendantEntitiesWithTag・外した後の数を比べる` → `none 000 any(a,c)=0 all(a,b)=0 find=000 | +a+b 110 any(a,c)=1 all(a,b)=1 find=110 | exceptA=1 100 any(a,c)=1 all(a,b)=0 find=100 | +c removeAllA=1 001 any(a,c)=1 all(a,b)=0 find=001`

## 仕様
- 成功の条件は単一型・配列とも 消えた件数 − null 参照だった件数 > 0。残すものしか無いときは失敗（UEFN 実機の記録の `again=fail` と合う）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation/Tags }

marker_tag := class(tag){}
special_tag := class(marker_tag){}

# marker_tag の系統だけを残し、それ以外を外す
KeepOnlyMarks(E:entity)<transacts><decides>:void =
    E.RemoveAllTagsExcept[marker_tag]

# 配列で残す型を複数指定する
KeepTwo(E:entity)<transacts><decides>:void =
    E.RemoveAllTagsExcept[array{marker_tag, special_tag}]
```
