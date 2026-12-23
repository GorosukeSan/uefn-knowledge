# navigation_path.IsStale

> 要約: 経路を求めた後に、経路に沿った場所の世界が変わったら成功する（StaleEvent が来た状態）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Navigation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@experimental
# Succeeds if the world along this path changed after the path was found, so the path may be out of date and a new `FindPath` call may return a different one. This is when `StaleEvent` fires. Fails if nothing along the path has changed yet.
IsStale<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `経路を求める → 直後の IsStale → 経路の真ん中に大きな cube を置く → 3 秒以内に StaleEvent が来るか → IsStale` → `no path`

## 仕様
- UEFN 実機の記録: 同じ点どうしの経路が成功したとき、直後の `IsStale` は失敗（`stale=f`）。作った直後は古くない。

## 例
```verse
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

Refresh(Mover:entity, P:navigation_path, From:vector3, To:vector3)<transacts>:?navigation_path =
    if (P.IsStale[]):
        if (New := Mover.FindPath(From, To).GetSuccess[]):
            return option{New}
    option{P}
```
