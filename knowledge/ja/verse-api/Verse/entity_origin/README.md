# entity_origin

> 要約: `entity`を位置の基準として渡すための型です。v44.00からは、`entity`を直接渡せるので使わなくて済みます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
v43.12までは、[SetOrigin](../entity/SetOrigin.md)に`entity`をそのまま渡せず、この型で包んでいました。古いコードを直すときは、包みを外すだけです。

## 使い方
```verse
# v43.12まで
Follower.SetOrigin(entity_origin{Entity := Target})

# v44.00から
Follower.SetOrigin(Target)
```

## 動きと注意点
- 包む書き方もv44.00で動くので、急いで直す必要はありません。
- 包んだあとに相手が動けば、`GetTransform()`の値も変わります。包んだ時点の位置を覚えているわけではありません（v44.00）。

## 宣言
```verse
# class to provide alternative origin to the 'transform_component' as an entity
entity_origin<native><public> := class<final>(origin):
    @editable
    Entity<native><public>:entity

    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Entity` `@editable` | `entity` | 基準にする相手。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetTransform` | 相手のワールドの位置・向き・大きさを返す。 |

## 関連
- [origin](../origin/README.md)
