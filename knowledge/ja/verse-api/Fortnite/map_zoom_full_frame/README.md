# map_zoom_full_frame
> 要約: 地図の全体が、ミニマップの枠にちょうど収まるようにします。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
小さい闘技場や1部屋のゲームのように、いつも全体が見えている方が遊びやすい島に使います。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }

FitWholeMap(Layer:map_layer(has_map_member_info)):void =
    set Layer.Appearance = map_appearance{Zoom := map_zoom_full_frame{}}
```

収まるのは[map_source](../map_source/README.md)の`Width`で決めた範囲です。広い島でそのまま使うと、1つ1つが小さくなって読めません。そのときは範囲を狭くするか、[map_zoom_fixed](../map_zoom_fixed/README.md)にします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom so the entire map fits the minimap panel.
map_zoom_full_frame<native><public> := class<concrete><computes><final>(map_zoom):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
