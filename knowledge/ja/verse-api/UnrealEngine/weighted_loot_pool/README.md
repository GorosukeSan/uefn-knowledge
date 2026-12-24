# weighted_loot_pool

> 要約: 候補に重みを付けて、出やすい物と出にくい物を分ける抽選プールです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/LootPools`

## 使いどころ
`AddOption`で候補を入れ、`SelectLoot`で引きます。重みは百分率ではなく候補どうしの比で、1と3の候補を40回引くと10回と30回になりました（v44.00）。

宝箱に入れるなら[basic_lootable_component](../basic_lootable_component/README.md)へ登録します。宝箱を使わない抽選なら、次のように直接引けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /UnrealEngine.com/LootPools }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ボタンを押した人に、抽選した武器を2つ渡す
weapon_lottery_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Pool := MakePool()
        Context := loot_context{}
        if (Loot := Pool.SelectLoot[Context]):
            for:
                Hotbar : Agent.FindDescendantComponents(fort_inventory_weapon_hotbar_component)
                Item : Loot
            do:
                Added := Hotbar.AddItem(Item)
                if (Added.GetError[]):
                    Print("空きが無い")

    MakePool():weighted_loot_pool =
        Pool := weighted_loot_pool{RollCalculator := loot_roll_calculator_fixed{Rolls := 2}}
        # ピストル3、ショットガン1の割合
        Pool.AddOption(weighted_loot_entry_item:
            EntityType := pistol_template
            WeightCalculator := loot_weight_calculator_fixed{Weight := 3.0}
        )
        Pool.AddOption(weighted_loot_entry_item{EntityType := shotgun_template})
        Pool
```

## 動きと注意点
候補が1つも無いと`SelectLoot`は失敗します。一方で、引く回数が0なら成功して空の配列が返ります（v44.00）。

同じ物が続けて出ることもあります。1回の抽選で出る数を抑えたいときは、候補の`MaxSelectionCount`を決めます。選べる候補が無くなると、回数が残っていても抽選は終わります。

`RemoveOption`は最初に見つかった1つだけを外します。`Options`フィールドはv44.00で無くなったので、中を見るには`GetOptions()`を使います。`@experimental`なので、公開する島では使えません（v44.10時点）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A `loot_pool` that makes weighted random selections from its entries.
# Entries with higher weights are selected more often. `RollCalculator` determines how many independent selections are made in a single call to `SelectLoot`.
weighted_loot_pool<public> := class<concrete>(loot_pool):
    @editable
    # Determines how many independent selections are made from the entries in a single call to `SelectLoot`. Defaults to a fixed count of `1`.
    RollCalculator<public>:loot_roll_calculator = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Returns this pool's entries, in the order `SelectLoot` considers them.
    GetOptions<public>()<reads>:[]weighted_loot_entry = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Adds `Option` after this pool's existing entries.
    AddOption<public>(Option:weighted_loot_entry)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Removes the first instance of `Option` from this pool's entries.
    # Fails if `Option` is not one of this pool's entries.
    RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}

    # Makes weighted random samples from the entries returned by `GetOptions` and returns the combined loot.
    # Stops early if no entry has both a positive weight and selections remaining. A selected entry whose `GetEntryValue` fails adds no loot but still uses up a selection.
    # To change how entries are weighted, use a custom `loot_weight_calculator`.
    # Fails if `GetOptions` returns no entries.
    SelectLoot<override><final>(Context:loot_context)<transacts><decides>:[]entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `RollCalculator` | `loot_roll_calculator` | 1回の抽選で何個引くか。決めなければ1個です。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetOptions` | 入っている候補を返します。 |
| `AddOption` | 候補を後ろに足します。同じ候補を2回足すこともできます。 |
| `RemoveOption` | 候補を1つ外します。無ければ失敗します。 |
| `SelectLoot` | 抽選して、出た物のentityをまとめて返します。 |
