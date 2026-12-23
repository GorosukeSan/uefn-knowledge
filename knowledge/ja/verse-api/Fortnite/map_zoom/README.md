# map_zoom

> 要約: Base for the ways of expressing zoom.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the ways of expressing zoom.
map_zoom<native><public> := class<abstract><computes><epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 層の既定の Appearance の Zoom は map_zoom_fixed（Factor 5）だった。
