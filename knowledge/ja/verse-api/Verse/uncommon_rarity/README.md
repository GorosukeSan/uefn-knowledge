# uncommon_rarity

> 要約: 下から2番目のレアリティ（アンコモン、緑）です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[rarity_component](../rarity_component/README.md)の`Rarity`に`uncommon_rarity{}`と入れます。`uncommon_rarity[Rank]`は、レア以上でも成功します。「ドロップ品の中でコモンを除く」という条件が、これ1つで書けます。

色は深い緑で、リニアの値は(0.083, 0.176, 0.024)でした（v44.00）。段階の比べ方は[rarity](../rarity/README.md)にあります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
uncommon_rarity<public> := class<allocates>(common_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | この段階を表す色。 |
