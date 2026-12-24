# legendary_rarity

> 要約: いちばん上のレアリティ（レジェンダリー、金）です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`legendary_rarity{}`を[rarity_component](../rarity_component/README.md)に入れます。`common_rarity`からの5段階では一番上なので、その中で`legendary_rarity[Rank]`が成功するのはレジェンダリーだけです。

ミシックとエキゾチックは、この並びには入っていません。使いたいときは[FortniteRarities](../../Fortnite/FortniteRarities/README.md)から選びます。色のリニアの値は(0.584, 0.396, 0.060)でした（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
legendary_rarity<public> := class<allocates>(epic_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | この段階を表す色。 |
