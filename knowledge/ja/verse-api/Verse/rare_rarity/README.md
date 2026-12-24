# rare_rarity

> 要約: 5段階の真ん中のレアリティ（レア、青）です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`rare_rarity{}`を[rarity_component](../rarity_component/README.md)に入れます。「レア以上なら演出を出す」という条件は、`rare_rarity[Rank]`だけで書けます。エピックとレジェンダリーも、この型を継承しているためです。

色のリニアの値は(0.177, 0.097, 0.871)でした（v44.00）。ちょうどレアだけを選ぶ書き方は[rarity](../rarity/README.md)を見てください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
rare_rarity<public> := class<allocates>(uncommon_rarity):
    Color<override>:color = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Color` | `color` | この段階を表す色。 |
