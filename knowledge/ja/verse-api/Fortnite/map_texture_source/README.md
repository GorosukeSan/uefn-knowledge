# map_texture_source
> 要約: 用意した画像を地図にします。手描きの地図や、実際の景色とは違う見せ方をしたいときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
画像の**上がワールドの+X側**になるように描きます。色も向きも変えられずに、そのまま出ます（v44.00）。

`Center`と`Width`には、絵が表す範囲を入れます。絵は正方形で用意し、端に当たるワールドの位置を先に決めてから描くと、矢印の位置が合います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/Assets }
using { /Verse.org/SpatialMath }

# 一辺120 mの範囲を描いた画像を地図にする
MakeDrawnView(ArenaCenter:vector3, MapImage:texture):map_source =
    map_texture_source{Center := ArenaCenter, Width := 12000.0, Image := MapImage}
```

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a texture.
map_texture_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Texture to show as the map.
    Image<native><public>:texture
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Image` | `texture` | 地図にする画像。 |
