# add_item_query_event

> 要約: アイテムが入る直前に「入れてよいか」を尋ねてくるイベントです。断ると、拾うことも渡すこともできなくなります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
「同じ鍵は1人1つまで」「このチームは銃を持てない」のような、持ち物の制限を作れます。入った後で取り上げるのと違い、一瞬持ってしまうことがありません。

## 使い方
武器ホットバーのentityにcomponentを付けて、`OnReceive`で受け取ります。playerのentityにはcomponentが付かないので、その下にあるインベントリの側で待ちます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Itemization }
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 鍵のアイテム
gate_key := class<concrete>(held_item_template){}

already_has_key := class<computes>(add_item_error){}

# 武器ホットバーの entity に付ける
one_key_rule_component := class<final_super>(component):

    Reject:already_has_key = already_has_key{}

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := add_item_query_event[SceneEvent]
            gate_key[Query.Item.Entity]
            HasKey[]
        then:
            Query.AddError(Reject)
        false

    HasKey()<decides><transacts>:void =
        Keys := for (Key : Entity.FindDescendantEntities(gate_key)):
            Key
        Keys.Length > 0

# 全員に one_key_rule_component を付ける
one_key_rule_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        Playspace.PlayerAddedEvent().Subscribe(Attach)
        for (Player : Playspace.GetPlayers()):
            Attach(Player)

    Attach(Player:player):void =
        spawn{AttachWhenReady(Player)}

    # 参加した直後はホットバーが無いことがあるので、10秒ほど探す
    AttachWhenReady(Player:player)<suspends>:void =
        for (Try := 1..20, Player.IsActive[]):
            for (Hotbar : Player.FindDescendantComponents(fort_inventory_weapon_hotbar_component)):
                AttachTo(Hotbar.Entity)
            Sleep(0.5)

    AttachTo(HotbarEntity:entity):void =
        if (not HotbarEntity.GetComponent[one_key_rule_component]):
            HotbarEntity.AddComponents(array{one_key_rule_component{Entity := HotbarEntity}})
```

`one_key_rule_device`をレベルに置くと、途中から参加した人も含めて全員に効きます。`AddError`に渡す理由は、`add_item_error`の派生クラスとして自分で作ります。イベントそのものは`<epic_internal>`なので、自分で作って送ることはできません。

## 動きと注意点
断ると`AddItem`も`CanAddItem`もエラーを返します（v44.00）。`CanAddItem`で調べただけでも届き、1回の`AddItem`で2回届きました（v44.10）。中で数を数えたり音を鳴らしたりせず、判定だけにしてください。

digestには、アイテムのentityからその子へも送ると書かれています。ただ、アイテムに付けたcomponentで待つと、1回も届きませんでした（v44.00）。インベントリの側で受けてください。

`OnReceive`は`false`を返します。`true`を返すと、そこから上のentityに届かなくなります。

## 宣言
```verse
# When adding an item, 'find_inventory_event' is used as a first pass to find the best inventory for an item. It is sent downwards.
# 'add_item_query_event' can be used to veto inventory choices, sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
add_item_query_event<native><public> := class<epic_internal>(scene_event):
    Item<native><public>:item_component

    Inventory<native><public>:inventory_component

    var<private> Errors<native><public>:[]add_item_error = external {}

    AddError<public>(Error:add_item_error):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Item` | `item_component` | 入ろうとしているアイテム。 |
| `Inventory` | `inventory_component` | 入れようとしているインベントリ。 |
| `Errors` | `[]add_item_error` | これまでに断った理由の一覧。空なら入ります。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddError` | 理由を渡して断ります。 |

## 関連
- [item_component](../item_component/README.md)
- [呼ばれる順番](../../../uefn/02_SceneGraphDesign/CallOrder.md)
