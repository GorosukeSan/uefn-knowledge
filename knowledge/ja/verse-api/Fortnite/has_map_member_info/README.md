# has_map_member_info

> 要約: Per member settings for a `map_layer`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Per member settings for a `map_layer`.
has_map_member_info<native><public> := interface(member_info_interface):
    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom factor that is not greater than `0.0`, is ignored, the member gets the layer appearance.
    Appearance<public>:?map_appearance = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Appearance` | `Appearance<public>:?map_appearance = external {}` | Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom f |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: メンバーの Appearance に倍率 12・濃さ 0.5 を入れると、層の既定の見え方ではなくメンバーの見え方で出た（目視のみ）。
