# fort_item_pickup_interactable_component
> 要約: 置いてあるアイテムを、近づいて操作すると拾えるようにするcomponentです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Itemization`

## 使いどころ
自作のアイテムを床や棚に置いて拾わせるときに使います。同じentityに、拾われる物としての[item_component](../../UnrealEngine/item_component/README.md)と、見て狙うための`mesh_component`が要ります。`held_item_template`には、拾うためのこのcomponentも最初から付いています。

触れただけで取れるコインのような物には向きません。範囲に入ったことを調べて、自分で渡します。

## 使い方
鍵が開くまで拾えない、展示ケースの中のアイテムの例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 拾えるアイテムと同じ entity に付ける
locked_item_component<public> := class<final_super>(component):
    # シーンに入り直したときに、また鍵をかけないための記録
    var IsUnlocked:logic = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if:
            not IsUnlocked?
            Pickup := Entity.GetComponent[fort_item_pickup_interactable_component]
        then:
            Pickup.Disable()

    # 鍵が開いたときに呼ぶ
    Unlock<public>():void =
        set IsUnlocked = true
        if (Pickup := Entity.GetComponent[fort_item_pickup_interactable_component]):
            Pickup.Enable()
```

`Disable`すると`CanInteract`が失敗し、拾えなくなります。`Enable`で元に戻ります。持ち物に入っている間も`CanInteract`は失敗するので、ほかの人が手元の物を拾うことはありません（v44.00）。

## 動きと注意点
### 拾われた後に処理を足す
拾えたときに音を鳴らすなどの処理は、派生クラスで`OnInteractionSucceeded`をオーバーライドして書きます。その中で`(super:)OnInteractionSucceeded(Agent)`も呼び、元の処理を残します。

持ち物に入ったかを外から知りたいなら、`item_component`の`ChangeInventoryEvent`をサブスクライブする方が、派生クラスを作らずに済みます。

### コードから拾わせることはできない
`Succeed[Agent]`を呼んでも、その人が操作を始めていなければ失敗し、アイテムは入りません（v44.00）。渡すだけなら、相手の[武器ホットバー](../fort_inventory_weapon_hotbar_component/README.md)などを探して`AddItem`します。

### 派生クラスで拾う条件を足す
`CanInteract`をオーバーライドして条件を足せます。`EnableItemInteraction`と`DisableItemInteraction`は、派生クラスの中だけで使う切り替えです。どちらで切り替えても、`CanInteract`の結果は`Enable`・`Disable`と同じように変わりました（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4040}
# Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
fort_item_pickup_interactable_component<native><public> := class(basic_interactable_component):
    OnAddedToScene<override>():void = external {}

    OnRemovingFromScene<override>():void = external {}

    Enable<override>():void = external {}

    Disable<override>():void = external {}

    CanInteract<native><override>(Agent:agent)<decides><reads>:void

    EnableItemInteraction<protected>():void = external {}

    DisableItemInteraction<protected>():void = external {}

    OnInteractionSucceeded<protected>(Agent:agent):void = external {}

    GetInteractorInventory<public>(Agent:agent)<transacts><decides>:inventory_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4040}`（v40.40 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable`、`Disable` | 拾える、拾えないを切り替える。 |
| `CanInteract` | 今その人が拾えるなら成功する。 |
| `GetInteractorInventory` | 拾った人の、入れ先になるインベントリを返す。無ければ失敗する。 |
| `OnInteractionSucceeded` | 操作が成功したときに呼ばれる。派生クラスでオーバーライドする。 |
| `EnableItemInteraction`、`DisableItemInteraction` | 派生クラスの中から、拾えるかを切り替える。 |
| `OnAddedToScene`、`OnRemovingFromScene` | シーンに入ったとき、外れるときの処理。 |

## 関連
- [アイテムの設計（拾えるアイテムの最小構成）](../../../uefn/02_SceneGraphDesign/SceneGraphItemPatterns.md)
- [basic_interactable_component](../../Verse/basic_interactable_component/README.md)
