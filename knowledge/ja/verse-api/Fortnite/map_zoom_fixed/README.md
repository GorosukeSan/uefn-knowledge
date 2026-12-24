# map_zoom_fixed
> 要約: ミニマップを、決めた倍率で拡大します。数が大きいほど、近くだけが大きく映ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
1で[map_source](../map_source/README.md)に入れた範囲のほぼ全体が映り、デフォルトは5、10にするとその2倍の大きさになりました（v44.00）。倍率は写す範囲に対する物なので、`Width`を変えたら見え方も変わります。

0以下の数や`NaN`を入れると、拡大だけでなく[map_appearance](../map_appearance/README.md)全体が無視されます。スライダーなどから数を作るときは、下限を決めておいてください。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Factor` | `float` | 倍率。0より大きい数。 |
