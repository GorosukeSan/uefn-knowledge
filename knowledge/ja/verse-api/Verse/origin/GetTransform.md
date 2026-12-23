# origin.GetTransform

> 要約: origin が表す基準のワールド transform を返す（entity_origin なら指す entity の transform）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `origin として持った entity_origin の GetTransform（対象を動かす前後）` → `(L=1.000000,U=2.000000,F=3.000000) afterMove=(L=5.000000,U=6.000000,F=7.000000)`

## 仕様
- UEFN 実機の記録: `entity_origin` の場合、対象を動かす前後で `(1, 2, 3)` → `(5, 6, 7)`。呼ぶたびに最新の値を返す（キャッシュしない）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

Where(O:origin)<transacts>:vector3 =
    O.GetTransform().Translation
```
