# map_zoom_fixed

> 要約: Zoom by an explicit multiplier. A larger number means a higher level of zoom.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Zoom by an explicit multiplier. A larger number means a higher level of zoom.
map_zoom_fixed<native><public> := class<concrete><computes><final>(map_zoom):
    @available {MinUploadedAtFNVersion := 4400}
    # Zoom multiplier. Must be greater than `0.0`. An appearance with a `NaN`, `Inf`, `-Inf`, zero or negative factor is ignored when set on a layer.
    Factor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Factor` | `Factor<native><public>:float = external {}` | Zoom multiplier. Must be greater than `0.0`. An appearance with a `NaN`, `Inf`, `-Inf`, zero or negative factor is ignored when set on a layer. |

## 実機での挙動
- 確認済み（v44.00 実機、読み返しと画面）: Factor 1 は写した範囲のほぼ全体、5 が既定、10 は 5 の 2 倍の大きさで出た。0 と NaN は、層に set したとき Appearance ごと無視される。
