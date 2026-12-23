# map_zoom

> 要約: Base for the ways of expressing zoom.
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the ways of expressing zoom.
map_zoom<native><public> := class<abstract><computes><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- v44.00: 層の既定の Appearance の Zoom は map_zoom_fixed（Factor 5）だった。
