# epic_rarity

> 要約: 上から2番目のレアリティ（エピック、紫）です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`epic_rarity{}`を[rarity_component](../rarity_component/README.md)に入れます。`epic_rarity[Rank]`が成功するのは、エピックとレジェンダリーの2つです。宝箱の光り方を上位2段階だけ変える、といった分け方に向いています。

色のリニアの値は(0.133, 0.040, 0.192)でした（v44.00）。Fortniteのアイテムに付けるなら、[FortniteRarities](../../Fortnite/FortniteRarities/README.md)の`Epic`を選びます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
epic_rarity<public> := class<allocates>(rare_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | この段階を表す色。 |
