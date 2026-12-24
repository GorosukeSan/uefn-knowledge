# FortniteRarities（モジュール直下の値）

> 要約: Fortniteのレアリティの値です。コモンからレジェンダリーに加えて、ミシックとエキゾチックがあります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization/FortniteRarities`

## 使いどころ
[rarity_component](../../Verse/rarity_component/README.md)の`Rarity`に入れます。Fortniteの見た目に合わせるなら、`/Verse.org/SceneGraph`の`epic_rarity{}`などではなく、こちらを使います。

```verse
MakeLegendary(Item:entity):void =
    if (Rank := Item.GetComponent[rarity_component]):
        set Rank.Rarity = FortniteRarities.Legendary
```

選べるのは`Common`、`Uncommon`、`Rare`、`Epic`、`Legendary`、`Mythic`、`Exotic`の7つです。レアリティを変えても武器の威力は変わらないので、強くするには[fort_trace_weapon_component](../fort_trace_weapon_component/README.md)の値も変えます。
