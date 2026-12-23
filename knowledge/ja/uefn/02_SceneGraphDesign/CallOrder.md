# componentとインベントリはどの順で呼ばれるか

> 要約: OnBeginSimulationが2回呼ばれて処理が二重になる、装備したときの処理をどこに書けばいいか分からない、という場合に見る呼び出し順の実測です。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（AddItem・RemoveItem・Equipの順番、撃破で装備が外れて復帰で戻ること）。ほかは片側だけ確認。サンプルコードは型チェックまでで、この形のままUEFNでは動かしていません

## サンプル
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# item の entity に付ける。装備している間だけ、同じ entity の明かりを点ける
equipped_light_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # 何度呼ばれても増えないように、前の購読を解いてから始める
        Unsubscribe()
        if (Item := Entity.GetComponent[item_component]):
            set Subscription = option{Item.ChangeEquippedEvent.Subscribe(OnEquippedChanged)}
            # 始まり直したときのために、今の状態を反映する
            if (Item.IsEquipped[]):
                SetLight(true)
            else:
                SetLight(false)

    OnEndSimulation<override>():void =
        Unsubscribe()
        SetLight(false)
        (super:)OnEndSimulation()

    OnEquippedChanged(Result:change_equipped_result):void =
        SetLight(Result.IsItemEquipped)

    SetLight(IsOn:logic):void =
        for (Light : Entity.GetComponents(), Lamp := sphere_light_component[Light]):
            if (IsOn?):
                Lamp.Enable()
            else:
                Lamp.Disable()

    Unsubscribe():void =
        if (Old := Subscription?):
            Old.Cancel()
        set Subscription = false
```

アイテムを装備している間だけ、そのentityの明かりを点けるcomponentです。itemに付けたcomponentは、`AddItem`のたびに一度止まって始まり直します。つまり`OnBeginSimulation`は何度も呼ばれます。

そのまま購読すると、呼ばれた回数だけ購読が増えてしまいます。そこで最初に前の購読を解いて、`OnEndSimulation`でも片付けています。「装備している間だけ」の処理は`ChangeEquippedEvent`で始めて終えると、撃破と復帰でも対で届くのでオススメです。

## 分かったこと

どの操作も、呼んだ関数が戻る前に、同じフレームの中で全部終わります。

| 操作 | 順番 |
|---|---|
| `AddEntities` / `AddComponents` | 全員の`OnAddedToScene` → 1つずつ`OnBeginSimulation`と`OnSimulate`の頭 → 次のフレームで最初のtick |
| `RemoveFromParent` / `RemoveFromEntity` | `OnSimulate`の取り消し（`defer`） → `OnEndSimulation` → 全員が済んでから`OnRemovingFromScene` |
| 別の親へ`AddEntities` | 外れる流れを全部 → 入る流れを全部。`OnBeginSimulation`がもう一度呼ばれます |
| `AddItem` | `add_item_query_event` → itemの`ChangeInventoryEvent` → itemのcomponentが始まる → `AddItemEvent` |
| `Equip` | `equip_item_query_event` → `ChangeEquippedEvent` → `EquipItemEvent` |
| `Unequip` | `unequip_item_query_event` → `ChangeEquippedEvent` → `UnequipItemEvent` |
| 装備中の`RemoveItem` | `remove_item_query_event` → 装備が外れる2つのイベント → itemのcomponentが止まる → `ChangeInventoryEvent` → `RemoveItemEvent` |

### componentのフック
親は子より先に始まり、終わるときは子が先でした。同じ段階の中の順番は、公式には保証されていません。`OnSimulate`は、自分の`OnBeginSimulation`のすぐ後に最初の待ちまで進みます。このとき、後ろのcomponentの`OnBeginSimulation`はまだです。

### インベントリで気をつける順番
- どこにも置いていないitemを`AddItem`すると、itemのcomponentは「始まる→止まる→始まる」と2回始まります。
- 問い合わせ（`add_item_query_event`）は、1回の`AddItem`で2回届きます。`CanAddItem`でも届きます。
- `CanEquip`と`CanRemoveItem`は問い合わせだけが届いて、イベントは出ません。
- ホットバーで持ち替えると、「前のが外れた」が「次のを付けた」より先に来ます。
- 別のインベントリへ移すと、`ChangeInventoryEvent`は「元→なし」「なし→先」の2回に分かれます。

### 撃破と復帰（playerのホットバー）
撃破した呼び出しの中で装備が外れます。itemはホットバーに残って、itemのcomponentも止まりません。約3.7秒で復帰すると、同じitemが自動で装備し直されます。

player自身には、componentを足しても何も呼ばれません。持ち物のentity（`inventory_component`を持つ物）には付いて、撃破と復帰に関係なく動き続けます。

## 置き方
1. `item_component`と`sphere_light_component`を持つitemのentityを用意します。
2. そのentityに`equipped_light_component`を付けます。
3. インベントリへ`AddItem`して、`Equip`します。

## 「こうしたい」のとき

### 自分の環境で順番を見たい
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 呼ばれた順番を出力ログで確かめる。親と子の entity に付けて比べる
hook_log_component<public> := class<final_super>(component):
    @editable
    Label:string = "A"

    OnAddedToScene<override>():void =
        (super:)OnAddedToScene()
        Print("{Label}: Added")

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Print("{Label}: Begin")

    OnSimulate<override>()<suspends>:void =
        defer:
            Print("{Label}: Simulate canceled")
        Print("{Label}: Simulate")
        Sleep(Inf)

    OnEndSimulation<override>():void =
        Print("{Label}: End")
        (super:)OnEndSimulation()

    OnRemovingFromScene<override>():void =
        Print("{Label}: Removing")
        (super:)OnRemovingFromScene()
```

親と子のentityに付けて、Labelを変えると順番がログで追えます。`RemoveFromParent`や別の親への付け替えも試してみてください。

## 気をつけること
- itemに付けるcomponentの`OnBeginSimulation`は、何度呼ばれてもいい形にします。
- 1回だけの処理は、`AddItemEvent`か`ChangeInventoryEvent`に書きます。
- 問い合わせの中では、断るかどうかだけを決めます。2回届くので、数を数えたりアイテムを消費したりしないでください。
- `OnBeginSimulation`で作った物は`OnEndSimulation`で片付けます。親を移すたびに両方呼ばれるので、片付けないと増えます。

## 確認したこと
- 確認済み（v44.10）: `AddItem`・`RemoveItem`・`Equip`の順番。撃破で装備が外れて、復帰で戻ること。playerにcomponentが付かないこと。
- 片側だけ確認（1人で1回）: ほかの行。
- 型チェックで確認（v44.10）: サンプルのコード。
- 未検証: サンプルを組み立てた形のままでの動き（明かりの点き方を含む）、2人以上、ラウンドをまたいだとき、実物の武器の場合。

## 関連
- [PlayerEntity](PlayerEntity.md)
- [StandardEntities](StandardEntities.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [Equip](../../verse-api/UnrealEngine/item_component/Equip.md)
- [AddItem](../../verse-api/UnrealEngine/inventory_component/AddItem.md)
