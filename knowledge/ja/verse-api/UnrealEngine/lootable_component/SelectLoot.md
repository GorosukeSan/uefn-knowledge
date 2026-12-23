# lootable_component.SelectLoot

> 要約: 抽選した entity の配列を返す（Instigator は抽選させた entity）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
# Returns loot entities, as determined by `Instigator`.
# Fails if a loot selection cannot be made.
SelectLoot<public>(Instigator:?entity)<transacts><decides>:[]entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `lootable_component の型で SelectLoot[false]、GetComponent[lootable_component]` → `viaBaseType: n=2(a=1,b=1,other=0) seen: instigator=none owner=set | GetComponent[lootable_component]=found`

## 例
```verse
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Open(Chest:lootable_component, Opener:entity)<transacts>:void =
    if (Loot := Chest.SelectLoot[option{Opener}]):
        Print("loot: {Loot.Length}")
    else:
        Print("nothing dropped")
```
