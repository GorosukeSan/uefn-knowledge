# origin

> 要約: `entity`の位置の「基準になれる物」を表す型です。[SetOrigin](../entity/SetOrigin.md)の引数で使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
v44.00から`entity`そのものがこの型として使えるので、普段は`Follower.SetOrigin(Target)`と書くだけで、名前を目にすることはありません。自分で書くのは、設定されている基準を`GetOrigin[]`で受け取って、位置を読むときです。

## 使い方
```verse
# 付いていく相手が今どこにいるか
if (Current := Follower.GetOrigin[]):
    Position := Current.GetTransform().Translation
```

## 動きと注意点
- `GetTransform`は、呼ぶたびに今のワールドの位置を返します。相手を動かしたあとに同じ値で呼び直すと、新しい位置になりました（v44.00）。
- 自分のクラスを`origin`にすることはできません。動かない1点を基準にしたいなら、そこに`entity`を置いて渡します。

## 宣言
```verse
# Interface to provide alternative origin to an entity which is defaulted to its parent. See `transform_component`
origin<native><public> := interface<epic_internal>:
    GetTransform<native_callable><public>()<transacts>:(/Verse.org/SpatialMath:)transform
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetTransform` | 基準になっている物の、ワールドの位置・向き・大きさを返す。 |

## 関連
- [entity_origin](../entity_origin/README.md)
