# cosmetic_loadout_component.OnAddedToScene

> 要約: Applies the authored loadout through the same path a runtime change takes.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
# Applies the authored loadout through the same path a runtime change takes.
OnAddedToScene<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_player_character{} の CosmeticLoadoutComponent に SetCosmetic → シーンに入れる → 別の cosmetic に替える` → `default=0 set=1 inScene=1 cosmeticComponents=1 | replace -> other count=1 cosmeticComponents=1`
