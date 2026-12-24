# map_capture_source
> 要約: 今のワールドを真上から写して、地図にします。絵を用意しなくて済みます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
[map_layer](../map_layer/README.md)の`View`に、中心と一辺の長さを入れて渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/SpatialMath }

# 一辺120 mの範囲を写す
MakeArenaView(ArenaCenter:vector3):map_source =
    map_capture_source{Center := ArenaCenter, Width := 12000.0}
```

写るのは見たままの景色です。配置したデバイスも時間帯の明るさも写り、地面の無い所は黒くなります（v44.00）。夜の島や屋根のある建物の中では読みにくい地図になるので、その場合は[map_texture_source](../map_texture_source/README.md)で絵を出します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image rendered live from the world.
map_capture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
