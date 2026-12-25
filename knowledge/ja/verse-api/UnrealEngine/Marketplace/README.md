# Marketplace（モジュール直下の関数・値）
> 要約: V-Bucksで買う商品を、島の中で売るためのモジュールです。商品を定義する型と、購入画面を出す・持っているか調べる・渡す・使う関数がそろっています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Marketplace`

## 売るまでの流れ
1. 商品の権利を[entitlement](../entitlement/README.md)の派生クラスで定義します。買った人が持つのはこれです。
2. 値段と売り方を[entitlement_offer](../entitlement_offer/README.md)の派生クラスで定義します。値段は`MakePriceVBucks`で作ります。
3. 押した人に`BuyOffer`で購入画面を出します。商品を並べた画面が欲しければ`ShowOffersDialog`です。
4. 参加したときに`GetPurchasedEntitlements`で持っている物を調べ、買った効果を配り直します。
5. 参加中の変化は`GetEntitlementsChangedEvent`で受け取ります。

置いた物をインタラクトして買ってもらうだけなら、[offer_interactable_component](../offer_interactable_component/README.md)で足ります。購入画面を出すところまで用意されています。

## 使い方
まだ持っていない人にだけ購入画面を出すクラスです。使い切りでない商品（`Consumable`が`false`）に使います。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Simulation }

purchase_desk := class:
    # 購入画面を出している人
    var BusyPlayers:[]player = array{}

    # 持っている状態で終わったら true
    BuyOnce(Player:player, Offer:entitlement_offer)<suspends>:logic =
        if (BusyPlayers.Find[Player]):
            return false
        # 制限されている人には出さない
        if (RestrictDirectPromptsToPurchase[Player]):
            return false

        set BusyPlayers += array{Player}
        defer:
            set BusyPlayers = BusyPlayers.RemoveAllElements(Player)

        Owned := GetPurchasedEntitlements(Player, Offer.EntitlementType)
        if (Owned[0](1) > 0):
            true
        else:
            BuyOffer(Player, Offer)
```

`BuyOffer`は、画面が閉じるまで返りません。イベントの関数からは`spawn{Desk.BuyOnce(Player, Offer)}`の形で呼び、同じ人の2回目は`BusyPlayers`で断っています。

`BuyOffer`が返すのは「買ったかどうか」で、途中でやめた場合も`false`です。`BuyOnce`は、すでに持っている人にも`true`を返します。効果を渡す処理は、`true`を受けてから呼びます。

## 動きと注意点
### 出してはいけない人を先に外す
国、年齢、機種、本人の設定によって、購入をうながす表示や有料のくじが制限される人がいます。関数は「制限されていれば**成功**」です。`if (RestrictDirectPromptsToPurchase[Player])`の中には、出さない処理を書きます。意味を逆に読み違えやすいので、`if`の中身を見直してください。

有料のランダムな商品では、`RestrictPaidRandomItems[Player]`も調べます。

### 所有の確認には自分の型を渡す
元の型の`entitlement`をそのまま渡しても、持っている物は調べられません。`GetPurchasedEntitlements(Player, entitlement)`は、digestの説明では永久に返りません。v44.00で試したときは1秒以内に0件で返ったので、バージョンや環境で変わる可能性があります。どちらになっても、所有の確認には使えません。

`GetEntitlementsChangedEvent`に渡すのも、digestでは実行時エラーになるとされています。v44.00ではサブスクライブしただけではエラーも通知も出ず、間違いに気付けませんでした。

商品をまとめて調べたいときは、自分で中間のクラスを1つ作り、商品をすべてそこから派生させて、そのクラスを渡します。派生した型の権利も結果に入ります。

返る配列の要素は（権利, 個数）のタプルです。個数は`Owned[0](1)`で読みます。持っていなければ配列は空です。

### 増えるだけでなく、減ることもある
`GetEntitlementsChangedEvent`は、購入だけでなく、返金や運営の対応による変化でも届きます。`Quantity`が今の総数、`Change`が増減です。`Quantity`が0になったときに効果を外す処理も用意しておきます。

### 渡す・使う
`GrantEntitlement`は購入画面なしで渡します。digestによると、`MaxCount`に収まっていれば渡され、`PaidRandomItem`などの申告による制限は確かめません。制限のある人へ渡してよいかは、呼ぶ前に自分で調べます。

`ConsumeEntitlement`は使い切りの商品を減らす関数です。使い切りでない商品や、個数が足りない場合は失敗します。どちらの関数も終わるまで待つので、効果を出すのは`true`を見てからにします。

### 値段
`MakePriceVBucks`は、-1や1.5を渡してもそのまま持ちます（v44.00）。公式ドキュメントの決まりは50〜5,000 V-Bucksの50刻みですが、間違えても作った時点では気付けません。決まった額を直接書き、読むときは`GetPriceVBucks`を使います（[price_vbucks](../price_vbucks/README.md)）。

### 公開前の購入はお試し
公式ドキュメントによると、編集セッション（Live Edit）と非公開のプレイテストはデバッグ用の扱いです。購入してもV-Bucksは減らず、買った権利も渡した権利もセッションの終わりに消えます。持っている物を調べて配り直す処理は、同じセッションの中で確かめます。実際の販売が始まるのは、島を公開してからです。

## 宣言
```verse
# Displays the Epic purchase UI to the player to purchase the `Offer`.
# Returns true if an offer was purchased.
BuyOffer<native><public>(Player:player, Offer:offer)<suspends>:logic

# Shows the Epic provided store front contain the specified `Offers`.
ShowOffersDialog<native><public>(Player:player, Offers:[]offer, ?Title:message = external {})<suspends>:void

# Get all available `entitlement`s for `Player`, along with the number of those `entitlement`s.
# This includes finding `entitlement`s of derived types.
# Calling GetPurchasedEntitlements(Player, entitlement) will suspend forever.
GetPurchasedEntitlements<native><public>(Player:player, entitlement_type:subtype(entitlement))<suspends>:[]tuple(entitlement_type, int)

# Used to listen for entitlement change events during a game session.
# Runtime error if `entitlement` is used directly.
GetEntitlementsChangedEvent<native><public>(Player:player, entitlement_type:subtype(entitlement)):listenable(tuple(player, []entitlement_change(entitlement_type)))

@available {MinUploadedAtFNVersion := 3800}
# Grant an entitlement directly to `Player`.
# This function does not gate granting entitlements based on EntitlementDisclosures.
# Entitlements are always granted assuming they match the MaxCount requirement.
GrantEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic

@available {MinUploadedAtFNVersion := 3800}
# Consumes a consumable `entitlement`.
# Fails if:
# * The `entitlement` is not consumable.
# * The `Player` does not own requested `Count` of `entitlement`.
ConsumeEntitlement<native><public>(Player:player, entitlement_type:concrete_subtype(entitlement), ?Count:int = external {})<suspends>:logic

# Informs if usage of direct prompts to purchase is restricted for `Player`.
RestrictDirectPromptsToPurchase<native><public>(Player:player)<decides><reads>:void

# Informs if usage of paid random items is restricted for `Player`
# due to platform, territory, age, or user configuration restrictions.
RestrictPaidRandomItems<native><public>(Player:player)<decides><reads>:void

MakePriceVBucks<native><public>(Amount:float)<converges>:price_vbucks

GetPriceVBucks<native><public>(P:price_vbucks):float
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `BuyOffer` | 購入画面を出し、閉じるまで待つ。買われたら`true`。 |
| `ShowOffersDialog` | 渡した商品を並べた店の画面を出し、閉じるまで待つ。`?Title`で見出しを付けられる。 |
| `GetPurchasedEntitlements` | 持っている権利と個数を、タプルの配列で返す。 |
| `GetEntitlementsChangedEvent` | 権利の数が変わったときに届くイベントを返す。 |
| `GrantEntitlement` | 購入なしで渡す。`?Count`で個数を決める。 |
| `ConsumeEntitlement` | 使い切りの権利を減らす。減らせなければ`false`。 |
| `RestrictDirectPromptsToPurchase` | 購入をうながす表示が制限されている人なら成功する。 |
| `RestrictPaidRandomItems` | 有料のランダムな商品が制限されている人なら成功する。 |
| `MakePriceVBucks` | V-Bucksの値段を作る。 |
| `GetPriceVBucks` | 値段を数で返す。 |

## 関連
- [島の中での販売（定義から復元まで）](../../../uefn/04_Gameplay_Platform/EntitlementsAndOffers.md)
- [販売の決まりの点検](../../../uefn/04_Gameplay_Platform/MonetizationGuidelineChecks.md)
