# basic_lootable_component

> 要約: 宝箱の中身を抽選するcomponentです。[loot_pool](../loot_pool/README.md)を登録しておき、開けたときに`SelectLoot`で中身を受け取ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
宝箱、敵のドロップ品、報酬の抽選に使います。「武器を1つ」と「素材を2つ」のように、別々の抽選を1つの箱にまとめられます。

ただし、`@experimental`の機能なので、公開する島では使えません（v44.10時点）。公開する島では、[重みを付けてアイテムを抽選する](../../../uefn/06_Samples/WeightedLoot.md)の作り方にしてください。

## 使い方
インタラクトするたびに武器を1つ抽選して、開けた人の武器ホットバーに入れる宝箱です。メッシュと[basic_interactable_component](../../Verse/basic_interactable_component/README.md)の付いた宝箱のentityに、このcomponentを足します。1回だけ開く箱にするなら、`basic_interactable_component`の`SuccessLimit`を設定します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

weapon_chest_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Lootable := GetOrAddLootable()
        if (Lid := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Lid.SucceededEvent.Await()
                Open(Lootable, Agent)

    # シーンに入り直したときは、前に付けた物を使う
    GetOrAddLootable():basic_lootable_component =
        if (Existing := Entity.GetComponent[basic_lootable_component]):
            Existing
        else:
            Added := basic_lootable_component{Entity := Entity}
            Entity.AddComponents(array{Added})
            Added.AddLootPool(MakePool())
            Added

    # ピストル3、ショットガン1の割合
    MakePool():weighted_loot_pool =
        Pool := weighted_loot_pool{}
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := pistol_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
        )
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := shotgun_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 1.0}
        )
        Pool

    Open(Lootable:basic_lootable_component, Agent:agent):void =
        if (Loot := Lootable.SelectLoot[option{Agent}]):
            for:
                Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
                Item : Loot
            do:
                Added := Hotbar.AddItem(Item)
                if (Added.GetError[]):
                    Print("空きが無かった")
```

抽選の仕組みは、次の型を組み合わせて作ります。

- [weighted_loot_pool](../weighted_loot_pool/README.md): 候補を持ち、重みに従って選ぶ
- [weighted_loot_entry_item](../weighted_loot_entry_item/README.md): 候補1つ分
- [loot_weight_calculator_fixed](../loot_weight_calculator_fixed/README.md): 出やすさ
- [loot_roll_calculator_fixed](../loot_roll_calculator_fixed/README.md): 引く回数

## 動きと注意点
返ってくるのは、作られただけでまだどこにも置かれていないentityです。インベントリに入れるか、シーンに加えるまで、プレイヤーには見えません。

プールを1つも登録していなくても、`SelectLoot`は成功して空の配列を返します（v44.00）。何も出ないときは、成功したかではなく中身の数を見てください。

同じプールを2回`AddLootPool`すると、2回抽選します。`RemoveLootPool`が外すのは最初の1つだけで、見つからないと失敗します。

古いサンプルにある`SourceLootPools`は、v44.00で無くなりました。登録は`AddLootPool`で行います。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `lootable_component` that contains loot pools and a selection mechanism that calls into each of them once.
basic_lootable_component<public> := class(lootable_component):
    @available {MinUploadedAtFNVersion := 4400}
    # Returns this component's loot pools, in the order `SelectLoot` queries them.
    GetLootPools<public>()<reads>:[]loot_pool = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Pool` after this component's existing loot pools.
    # A pool that is added more than once is queried once for each time it was added.
    AddLootPool<public>(Pool:loot_pool)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first occurrence of `Pool` from this component's loot pools.
    # Fails if `Pool` is not one of this component's loot pools.
    RemoveLootPool<public>(Pool:loot_pool)<transacts><decides>:void = external {}

    # Calls `SelectLoot` on each pool returned by `GetLootPools` and returns an array combining all of the results.
    SelectLoot<override>(Instigator:?entity)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddLootPool` | プールを後ろに登録します。 |
| `RemoveLootPool` | 登録したプールを1つ外します。無ければ失敗します。 |
| `GetLootPools` | 登録したプールを、抽選する順に返します。 |
| `SelectLoot` | 全部のプールで1回ずつ抽選し、結果を1つの配列で返します。引数は開けた人です。 |
