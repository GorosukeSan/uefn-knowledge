# entitlement_change

> 要約: 持っている権利の数が変わったときに届く、変化1件分の情報です。今の総数と増減が入っています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 使いどころ
[GetEntitlementsChangedEvent](../Marketplace/README.md)が、この型の配列を渡します。自分で作ることはなく、受け取って読むだけです。

購入だけでなく、返金や運営の対応で**減った**ときにも届きます。買ったときに効果を付ける処理だけを書くと、返金の後も効果が残ります。

## 使い方
追加ステージの権利を持っている人だけを、バリアの向こうへ通す例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

# 追加ステージの商品は、このクラスから <concrete> を付けて派生させる
extra_stage_entitlement<public> := class<abstract>(entitlement){}

stage_gate_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)

    OnPlayerAdded(Player:player):void =
        spawn{WatchOwnership(Player)}

    WatchOwnership(Player:player)<suspends>:void =
        race:
            WaitForLeave(Player)
            # 先に待ち始めて、調べている間の変化も受け取る
            sync:
                WatchChanges(Player)
                CheckOwned(Player)
        # 抜けた人の分を外す。入り直したら、また調べる
        Gate.RemoveFromIgnoreList(Player)

    WaitForLeave(Player:player)<suspends>:void =
        loop:
            Leaver := GetPlayspace().PlayerRemovedEvent().Await()
            if (Leaver = Player):
                break

    WatchChanges(Player:player)<suspends>:void =
        loop:
            Result := GetEntitlementsChangedEvent(Player, extra_stage_entitlement).Await()
            for (Changed : Result(1)):
                Refresh(Player, Changed.Quantity)

    # 最初に持っているかは、イベントでは届かないので調べる
    CheckOwned(Player:player)<suspends>:void =
        Owned := GetPurchasedEntitlements(Player, extra_stage_entitlement)
        if (Owned[0](1) > 0):
            Gate.AddToIgnoreList(Player)

    Refresh(Player:player, Quantity:int):void =
        if (Quantity > 0):
            Gate.AddToIgnoreList(Player)
        else:
            Gate.RemoveFromIgnoreList(Player)
```

判定に使うのは`Quantity`です。`Change`は「3個増えた」のような増減なので、足し引きで自分の数を合わせようとすると、受け損ねたときにずれます。`Change`は「3個手に入れた」と画面に出すときに読みます。

この例は、`extra_stage_entitlement`から派生させた商品が1つの場合の書き方です。2つ以上の商品があると、変化は商品ごとに別々の1件で届きます。片方が0になっても、もう片方を持っていないか調べ直してください。

## 宣言
```verse
# Entitlements that have changed in quantity.
# This will also include entitlement changes triggered by moderation, refunds and other commerce operations.
entitlement_change<native><public>(t:type) := class<internal>:
    (/UnrealEngine.com/Marketplace/entitlement_change:)Marketplace_entitlement_change_Variance<private>():tuple(t) = external {}

    # Entitlement that has changed in quantity.
    Entitlement<native><public>:t

    # Total quantity of the entitlement now owned.
    Quantity<native><public>:int

    # Change to the original quantity of entitlement.
    Change<native><public>:int
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Entitlement` | `t` | 数が変わった権利。`t`はイベントに渡した型。 |
| `Quantity` | `int` | 今持っている総数。 |
| `Change` | `int` | 変化する前からの増減。 |

## 関連
- [Marketplace（売るまでの流れ）](../Marketplace/README.md)
- [島の中での販売](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
