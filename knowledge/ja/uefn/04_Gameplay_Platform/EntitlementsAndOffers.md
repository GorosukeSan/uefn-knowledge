# 島内取引（entitlement / entitlement_offer）

> 要約: 島で有料アイテムを売りたいのに、所有確認が返ってこない、`BuyOffer`が返らない、クエストがコンパイルできない（3600 / 3506 / 3509）、というときのまとめです。商品の定義から購入、復元、v43のProgression APIまで扱います。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00）が中心。節ごとの内訳は「確認したこと」

## 最初にハマりやすい所

V-Bucksで売る商品を作ると、次のような所でつまずきやすいです。

- `GetPurchasedEntitlements`に基底の`entitlement`を渡すと、永久に返りません。
- `BuyOffer`は、購入画面が閉じるまで返りません（suspends）。
- 参加直後は所有確認に数秒かかります。その前に走った装備の復元は、所有を知らないままです。
- v43.00の時点では`price_vbucks`がinternalなので、価格を画面に表示できません。
- V-Bucks購入が成立するのは公開された島だけです。編集セッションでは、画面の流れしか確認できません。
- Offerの`EntitlementType`をコピペで別商品のまま残すと、購入しても別の商品が付与され、所持判定も狂います。

## 作り方

### 1. 定義: 商品ごとにmoduleを分け、情報と定義を2層にする

```verse
# 断片: ItemInfo は名前・説明・アイコンを持つ別の module（アイコンの texture はアセットのモジュールから参照する）
using { /UnrealEngine.com/Marketplace }
using { /Verse.org/Assets }   # texture

ItemA<public> := module:
    # 表示用の文言とアイコンは情報 module に置いた <localizes> の message / texture を参照する
    item_a_entitlement<public> := class<concrete>(entitlement):
        var Name<override>:message = ItemInfo.Name
        var Description<override>:message = ItemInfo.Description
        var ShortDescription<override>:message = ItemInfo.ShortDescription
        var Icon<override>:texture = ItemInfo.Icon
        Consumable<override>:logic = false
        MaxCount<override>:int = 1
    item_a_offer<public> := class<concrete>(entitlement_offer):
        var Name<override>:message = ItemInfo.Name
        var Description<override>:message = ItemInfo.Description
        var ShortDescription<override>:message = ItemInfo.ShortDescription
        var Icon<override>:texture = ItemInfo.Icon
        EntitlementType<override>:concrete_subtype(entitlement) = item_a_entitlement
        Price<override>:price_dimension = MakePriceVBucks(300.0)
```

情報のmoduleに`<localizes>`の名前・説明・短い説明とアイコンを置き、定義のmoduleにentitlementとofferのクラスを置きます。1商品1moduleにしておくと、名前が衝突しません。

entitlementの派生とofferの派生は、どちらも`<concrete>`にします。非消費型は`Consumable=false`と`MaxCount=1`、消費型は`Consumable=true`と上限を指定します。ゲームプレイに有利な商品は、`ConsequentialToGameplay=true`にします。

offerに渡すのはentitlementの値ではなく型（`concrete_subtype`）です。そのため、`MaxCount`や`Consumable`を実行時に変えて売ることはできません。条件ごとにentitlementの型を分けましょう。

もしランダムな中身の商品なら`PaidRandomItem`、有料エリアなら`PaidArea`をtrueにして申告します。どちらも`entitlement`のフィールドです。年齢や国による販売制限に関わるので、既定のままにしないでください。

### 2. 購入: spawnして処理中ガード

`BuyOffer(Player, offer{})`は選択ごとにspawnします。同じプレイヤーの購入処理中は、次を受け付けないようにします。戻り値は`logic`で、購入されたらtrueです。

商品情報には「ゲーム内通貨の価格（任意）」と「Offer（任意）」を両方持たせると便利です。通貨の価格があれば通貨で購入、なければOfferで購入、と分ければ、1つのストアUIで両方を扱えます。Offerは`@editable ?concrete_subtype(entitlement_offer)`で受けて、Entitlement型は`offer{}.EntitlementType`で取ります。

`RestrictDirectPromptsToPurchase[Player]`が成功するプレイヤーは、年齢や地域の理由で購入UIを出せません。購入の導線から外してあげてください。

無料で渡す場合は`GrantEntitlement`、消費は`ConsumeEntitlement`です。いずれもsuspendsなので、ハンドラからspawnします。

### 3. 所有の確認と復元: 参加時の確認＋変化の監視

所有の正しい情報はEpic側にあります。セーブには書かずに「そのセッションの間だけ解放」として持ち、退出時に破棄します。

ラウンド開始時と途中参加時に、プレイヤー × 具象Entitlement型ごとにspawnして、`GetPurchasedEntitlements(Player, Type)`で確認します。戻り値は配列なので、所有数は`Result[0](1) > 0`のように要素tupleの2番目で判定します。

確認は**参加時に1回だけ**にしてください。型ごとの監視の中で、毎回全部の型を確認し直す作りがありました。これだと型数Eに対して、1人あたりE²回の`GetPurchasedEntitlements`になります。コードを読んで見つけた作りで、実測はしていません。

共通の中間抽象クラス（`class<abstract>(entitlement)`）を作って渡せば、1回の呼び出しで派生がまとめて返る可能性があります。digestのコメントが言っているのは、「基底の`entitlement`を渡すと返らない」ことだけです。中間クラスで返るかは未検証なので、実機で確かめてください。

確認が終わったら、`GetEntitlementsChangedEvent(Player, Type).Await()`のループで変化を監視します。島の外や別セッションでの購入も反映できます。`Await()`の戻り値の2番目が変化の配列で、各要素の`Quantity > 0`なら解放します。ループは、プレイヤーの退出イベントとraceして終わらせます。

参加直後の装備の復元は所有確認より先に走るので、確認が終わったらもう一度復元を走らせましょう。

返金や取り消しへの対応は、確かめられた手順がありません。変化の監視で「`Quantity > 0`で解放」だけにしている例には、0になったときに再ロックする処理がありません。監視を使わず、参加時の確認だけの例もあります。

返金・取り消しで`GetEntitlementsChangedEvent`が発火するか、そのとき`Quantity`が0になるかは未検証です。対応する場合は「`Quantity <= 0`で解放を取り消す」を足して、公開された島で確かめてください。

### 4. 検証項目

OfferとEntitlementが1対1で対応しているかは、機械的に確認します。例えば、offerのmodule名と`EntitlementType`のmodule名が一致するかをgrepで検査します。

`/Fortnite.com/Marketplace`は非推奨で、警告2009が出ます。`/UnrealEngine.com/Marketplace`を使ってください（[ApiVersionMigration](ApiVersionMigration.md)）。v43.00のdigestでは、前者のモジュール全体が後者への`@deprecated`の別名になっています（`ConsumeEntitlement`を含む17件）。

もし購入用のインタラクトを自前で作ろうとしている場合は、先に標準の`offer_interactable_component`で足りるか確かめましょう。`/UnrealEngine.com/Marketplace`にある`interactable_component`の派生で、`@editable var Offer:offer`を持っています。購入済みの判定や購入UIの表示まで、標準側がやってくれます。実機での挙動は、まだ確認していません。

### 5. クエスト（v43のProgression API）と報酬

v43.00でProgression APIが作り直されました。`/Verse.org/Progression`・`/UnrealEngine.com/Progression`・`/Fortnite.com/Progression`で、`@available {MinUploadedAtFNVersion := 4300}`が付きます。v42の書き方はコンパイルエラーになります（[ApiVersionMigration](ApiVersionMigration.md)の2）。

構成は次のとおりです。

- `quest`は`objective`のサブクラスです。`basic_quest`は`quest` + `has_objective` + `has_quest_rewards`で、`Objective`が完了すると自動で完了します。`Rewards`を配るのは、成功で終わったときだけです。
- questは必ず1つの`quest_collection`に属します。アーキタイプで`Collection`を指定しないと3600になります。Fortniteのクエスト画面に出す場合は、`fort_quest_collection`に入れてください。
- `basic_quest`自身には`Name` / `Description` / `ShortDescription` / `Icon`がありません。表示の情報は、`has_quest_presentation`（`has_icon` + `has_description`）を実装して持たせます。
- 報酬は`quest_reward`の派生です（`entitlement_quest_reward`もその1つ）。報酬の変更は`SetRewards(...)`で行います。`set Quest.Rewards`と書くと3509です。
- `Join` / `Abandon` / `Activate` / `Complete`は`<decides>`ではなくresultを返します。`GetSuccess[]`や`GetError[]`で確かめてください。

#### 実機で確かめた動き

（型チェック済み・v44.00）

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Progression }
using { /Verse.org/Assets }
using { /UnrealEngine.com/Progression }
using { /Fortnite.com/Progression }

QuestText<localizes>(S:string):message = "{S}"

coin_reward := class(quest_reward):
    # Memberships は Receive が true の参加者
    OnGrant<override>(Memberships:[]quest_membership)<transacts>:void =
        Print("Granting reward: {Memberships.Length} players")

collect_quest := class(basic_quest, has_quest_presentation){}

StartCollectQuest(Player:agent, Collection:quest_collection, Icon:texture):progress_objective =
    Goal := progress_objective{RequiredProgress := 5.0}
    Quest := collect_quest:
        Objective := Goal
        Collection := Collection
        Icon := Icon
        Name := QuestText("Collect apples")
        Description := QuestText("Collect 5 apples")
        ShortDescription := QuestText("5 apples")
        ShowNotification := true
        AllowFavorite := false
        Categories := array{}
    Reward := coin_reward:
        Icon := Icon
        Name := QuestText("Coins")
        Description := QuestText("Receive coins")
        ShortDescription := QuestText("Coins")
    Quest.SetRewards(array{Reward})
    Joined := Quest.Join(agent_quest_participant{Agent := Player}, quest_participant_info{})
    if (not Joined.GetSuccess[]) then Print("Join failed")
    Quest.Activate()
    Goal   # Goal.SetProgress(...)で進める。5になるとクエストが完了し、報酬が渡る
```

クエストを作って参加させる関数です。呼び出し側は戻り値の`progress_objective`を受け取り、`SetProgress`で進めます。

**参加**: `fort_quest_collection{}`に入れたquestに、`agent_quest_participant{Agent := Player}`と`quest_participant_info{}`で`Join`すると成功し、`OnJoin`が呼ばれます。`quest_participant_info{}`の既定は、Contribute / Observe / Receiveがすべてtrueです。

**進捗**: `progress_objective`は、Progressが`RequiredProgress`以上になると自動でCompleteになります。Activateしていなくても、`SetProgress`でCompleteになります。境界の注意は[01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)の7dにあります。

**完了と報酬**: objectiveが完了すると`basic_quest`もCompleteになり、`quest_reward.OnGrant`が自動で呼ばれます。自分で`GrantRewards`を呼ばなくて大丈夫です。

**放棄**: `Abandon`はokを返し、`OnAbandon`が呼ばれます。quest自体は、他の参加者のためにActiveのまま続きます。

**objectiveの状態**: 2回目の`Activate`はerrです。一方、`Complete`は2回目もokで、`OnComplete`がもう一度呼ばれます。Activateしていないobjectiveにも`Complete`が通り、`CompleteEvent`も届きます。

そのため、自分で完了させる処理は、`State`がCompleteでないことを確かめてから呼びましょう。報酬を`OnComplete`で配る自作objectiveは、二重に配ってしまいます。

完了を待ちたい場合は、`Quest.CompleteEvent`やcollectionの`CompleteEvent`を使います。`race { 進捗更新 / 完了イベント.Await() }`の構成はそのまま使えます。

**表示**: `has_quest_presentation`を実装したら、`ShowNotification` / `AllowFavorite` / `Categories`と`Icon` / `Name` / `Description` / `ShortDescription`を、アーキタイプで必ず初期化してください。無いと3600になります。`SetShowNotification`と`SetAllowFavorite`は効きます。`quest_reward`の派生も、`Icon` / `Name` / `Description` / `ShortDescription`の初期化が必要です。

クエスト画面に実際に出るか、`Receive`をfalseにした参加者が報酬から外れるか、`entitlement_quest_reward`で本当にentitlementが付くかは、まだ確認していません。

#### 公式ドキュメントから（実機では見ていない）

**状態と遷移**: questはInactive / Active / Completeの3状態です。Completeになったquestはそのまま固定で、新しい参加は断られます。objectiveはCompleteからActiveへ戻ることもあります。`progress_objective`が目標を下回ったときや、自作objectiveを再Activateしたときです。questの完了は1回だけですが、objectiveは複数回完了を報告する可能性があります。

**完了の順序**: `CompleteEvent`（コミット時に届く）→ `CanComplete` → `OnComplete`の順です。`CanComplete`は上書きできますが、迂回はできません。`OnComplete`を上書きして`(super:)OnComplete(Reason)`を呼ばないと、questは完了しません。

**失敗の状態はありません**: 勝ち負けを分けるのは、完了の理由（`succeed_objective_reason`か`fail_objective_reason`）だけです。`basic_quest`が報酬を配るのは、成功の理由のときだけです。失敗は参加者全員に及ぶので、人ごとに失敗させたい場合は人ごとにquestを作ります。負けたかどうかは`State`ではわからないので、`CompleteEvent`の時点で理由を保存してください。やり直すときは新しいquestを作ります。

**報酬**: 配るのは、成功で完了したときの1回だけです。対象は`Info.Receives`がtrueのmembershipだけです。quest側の`CanReceive(Membership, Reward)`で、報酬ごとに外すこともできます。`OnComplete`の中で放棄した参加者は受け取れません。報酬の失敗（実行時エラーやエラー結果）は警告ログになるだけで、完了は取り消されません。

**ロールバックできない呼び出しは`OnGrant`に書かないでください**: `OnGrant`は`<transacts>`なので、`item_granter_device.GrantItem`のような巻き戻せない関数は呼べません。報酬クラスの`GrantEvent`を購読して、ハンドラで渡します。この場合、`OnGrant`は空にします。

**放棄**: 進行中でも完了後でもできます。`CanAbandon`は結果を返すので、拒否に理由を付けられます。後始末は`AbandonEvent`の1か所に書きましょう。自発的な放棄も、コードからの除外も、同じ道を通ります。`has_objective_contributors`を実装したobjectiveは、放棄しても貢献者の配列を触りません。そのため、`RemoveContributor(Agent)`を自分で呼んでください。

**参加者**: 1人につき`quest_participant`は1つで、セッション中は使い回します。同じagentの参加者を2つ作ると、2つ目は断られます。`quest_participant_info`の`Contributes`を後から変えれば、再参加なしで観戦から貢献者へ変えられます。`Observes`はquest画面に出すかどうかです。

**進行モデル**: 次の4種があります。

| モデル | 中身 |
|---|---|
| Personal | 人ごとに1つ。進捗も人ごと |
| Assisted | 人ごとに1つ。誰かの行動が参加者全員へ波及 |
| Shared | 全員で1つ。セッション限りで、人ごとの保存は不可 |
| Co-op | 人ごとに1つ。`Contributes := true, Observes := false, Receives := false`の裏方 |

個人用は、人ごとにquestを作って実現します。進捗はquest（objective）のインスタンスの上にあり、参加者の上にはありません。

**保存**: questの進捗は自動では保存されません。保存は自分で作ります（[SaveDataOperations](SaveDataOperations.md)）。

**通知**: `has_quest_presentation`を実装すると、進捗や状態が変わるたびに通知が出ます。`ShowNotification`をfalseにすれば抑えられますが、値はquest画面の次の更新まで読まれません。進捗を変える呼び出しの前に、最終的な値にしておきましょう。また、quest自身は完了時に自分のフラグを変えられません。進める側が`NewProgress >= RequiredProgress`を先に計算して管理します。

**入れ子**: `SetObjective(InObjective)`で、questのobjectiveに別のquestを入れられます。Aの完了がBを進める形は、これを使って自分で組みます。`basic_quest`のobjectiveは1つだけです。questが属せる`quest_collection`は1つですが、collectionは何個作っても大丈夫です。

### 6. 「一度買えば持ち続ける」アイテムはentitlementで所有を判定する

所有は、セーブではなくentitlementの有無で決めます（購入は実機では確認していません）。参加時と、アイテムを外す場面（区画からの退出など）で、「所有していて手元に無ければ1個渡す」ようにします。

もし既存の消耗品版をプレハブ複製して作る場合は、アイテムのIDを必ず別にしてください。同じIDだと、個数の保存が消耗品版とぶつかります。使っても減らないので、使用間隔を長めにして連打を防ぎます。

表示名を変える派生は、`description_component`のフィールドの既定値上書きではなく、`OnAddedToScene`で設定します（[01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md)の7）。

### 7. 所有判定は1か所に寄せる

売り切れ表示、購入ダイアログ、購入処理、持ち物メニューの所持表示、参加時の復元が、すべて同じ1つの「解放済みか」の関数を見る作りにしました。すると、商品どうしの関係をこの関数に足すだけで、全体に反映されました。

関係というのは、おまけやセットのことです。おまけは「Sを持つならMも持つ扱い」です。セットは「セットを持てば中身すべてを持つ」、逆も同じで、セット自体は装備しません。関係は`Items:[]entity`（MCPで書ける）で持ち、辿るときは循環しても止まるようにします。

Epicの`bundle_offer`（複数のofferの束）は、中身の一部をすでに持つ人の挙動が文書にありません。そのため使わずに、セット1つ分の`entitlement_offer`として売りました。

### 8. 購入画面のアイコン・価格・購入可否（v43.00〜v43.12）

**購入画面（Offer）のアイコンはエディタから設定できません**。`entitlement`の`Icon`はVerseクラスの既定値です。`entitlement`は型（`concrete_subtype`）で渡すので、実行時にも差し替えられません。

Verseが参照するテクスチャは、アセットのモジュール（`VerseAsset/Texture`など）に置きます。テクスチャがdigestに出ない間は、Verseを変えずに`BuildAll`（空配列）します。digestに出たのを確かめてから、Verseを追加してください。

表示用の金額を`@editable`で持つと、Epic側の実際の値段とずれます。Offerの中の`Price`を正としてください。

また、**V-Bucksの残高はVerseから読めません**（v43.12時点）。買えるかどうかはEpicの購入画面が判定します。UIで実装できるのは、V-Bucks商品は常に購入ボタンを出し、ゲーム内通貨の商品だけ「足りない」でグレーにする、というところまでです。

倍率のある装備が手に入るなど、ゲームプレイに影響する商品は、`ConsequentialToGameplay`をtrueにして申告します。「保存済みの進行フラグが立つまで購入不可」という条件口を持たせると、準備中の商品を表示だけして売らないこともできます。

公開前の点検（名前の禁止語、全言語の翻訳）は、[MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)にまとめています。

### 9. 一度買えば持ち続ける商品は、購入記録から毎回配り直す

`Consumable=false`の商品は、入場時、購入状況の確認時、区画から出たときに、持ち物に無ければ配ります。セーブデータには入れず、残るのは購入記録だけです。

不具合の報告で「動かない人は特定のアイテムを持っている」という手がかりが出たら、それはテスト購入歴（非公開版での購入を含む）のあるアカウントだということです。MCPの付与ツールで付けたモノは購入記録ではないので保存されず、次の入場で消えます。

## やってしまいがちなこと

基底の`entitlement`を所有確認に渡したり、V-Bucks商品の所有をセーブに書いたりするのは避けましょう。`BuyOffer`を同期的に待つとハンドラが塞がります。連打を受け付けないようにもしてください。

## 確認したこと
- 片側だけ確認（v43.00）: 5の「実機で確かめた動き」（参加・進捗・完了と報酬・放棄・objectiveの状態・表示）。報酬は、自作の`quest_reward`の派生で、参加者1人のときにMemberships 1件で確認しました。
- 型チェック済み（v44.00）: クエストの例。実行時の動きは、上の「片側だけ確認」の項目のとおりです。
- ビルドで確認（v43.00）: v42の書き方がコンパイルエラーになること。
- digestの宣言・コメント: 2の`BuyOffer`の戻り値、1の`PaidRandomItem`と`PaidArea`（v44.00）、4の非推奨の別名と`offer_interactable_component`（v43.00）。
- 未検証: 3のE²回の呼び出し（コードの読み取り）、中間クラスでまとめて返るか、返金・取り消しのときの動き、`offer_interactable_component`の実機の挙動。
- 未検証（v43.00時点）: クエスト画面の表示、`Receive`をfalseにした場合、`entitlement_quest_reward`の付与。
- 公式ドキュメントから（実機では見ていない）: 5の状態、完了の順序、報酬、放棄、参加者、進行モデル、保存、通知、入れ子。
- ビルドと起動ログで登録を確認（v43.10）: 6。購入は実機では見ていません。
- 片側だけ確認（コードの読み取り）: 7、9。7は実機では見ていません。
- 片側だけ確認: 8のテクスチャの手順（実装後のビルドの失敗と再起動を経て確認）と、V-Bucks残高まわり。

## 関連
- [ApiVersionMigration](ApiVersionMigration.md)
- [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
