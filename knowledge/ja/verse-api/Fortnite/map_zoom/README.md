# map_zoom
> 要約: ミニマップの拡大の決め方を表す、元になる型です。倍率で決めるか、全体を収めるかの2つがあります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
直接は作れません。次のどちらかを[map_appearance](../map_appearance/README.md)の`Zoom`に入れます。

- [map_zoom_fixed](../map_zoom_fixed/README.md): 倍率を数で決める。周りだけを大きく見せたいとき
- [map_zoom_full_frame](../map_zoom_full_frame/README.md): 地図の全体を枠に収める。小さい闘技場など

何も入れないと、倍率5の`map_zoom_fixed`です（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the ways of expressing zoom.
map_zoom<native><public> := class<abstract><computes><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
