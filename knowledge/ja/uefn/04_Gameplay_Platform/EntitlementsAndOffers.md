# 島内取引（entitlement / entitlement_offer）

> 要約: V-Bucks 商品の定義、購入、所有の確認と参加時の復元、検証項目。島内で有料アイテムを売るとき、v43 の Progression API でクエストと報酬を作るときに使う。`GetPurchasedEntitlements` が返らない、`BuyOffer` が返らない、3600 / 3506 / 3509 でクエストが書けない、といった症状もここ。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00）が中心。節ごとに印を付けた

## 問題 / 背景
- `GetPurchasedEntitlements` に基底の `entitlement` を渡すと永久に返らない。
- `BuyOffer` は購入画面が閉じるまで返らない（suspends）。
- 参加直後は所有確認が数秒かかり、その前に走った装備の復元は所有を知らない。
- v43.00 時点では、`price_vbucks` は internal で、価格を画面に表示できない。
- V-Bucks 購入は公開された島でのみ成立し、編集セッションでは画面の流れしか確認できない。
- Offer の `EntitlementType` をコピペで別商品のまま残すと、購入しても別商品が付与され所持判定も狂う。

## 解決策

### 1. 定義: 商品ごとに module を分け、情報と定義を 2 層にする
- 情報 module に `<localizes>` の名前・説明・短い説明とアイコンを置き、定義 module に entitlement と offer のクラスを置く。1 商品 1 module にすると名前衝突が無い。
- entitlement 派生と offer 派生はどちらも `<concrete>`。非消費型は `Consumable=false`、`MaxCount=1`。消費型は `Consumable=true` と上限。
- ゲームプレイに有利な商品は `ConsequentialToGameplay=true`。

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

### 2. 購入: spawn して処理中ガード
- `BuyOffer(Player, offer{})` は選択ごとに spawn し、同じプレイヤーの購入処理中は次を受け付けない。
- 商品情報に「ゲーム内通貨の価格（任意）」と「Offer（任意）」を両方持たせ、通貨の価格があれば通貨での購入、なければ Offer で購入、と分岐すると 1 つのストア UI で両方を扱える。Offer は `@editable ?concrete_subtype(entitlement_offer)` で受け、Entitlement 型は `offer{}.EntitlementType` で取る。
- `RestrictDirectPromptsToPurchase[Player]` が成功するプレイヤー（年齢・地域で購入 UI を出せない）は購入導線から除外する。
- 無料付与は `GrantEntitlement`、消費は `ConsumeEntitlement`。いずれも suspends なのでハンドラから spawn する。

### 3. 所有の確認と復元: 参加時の確認＋変化の監視
- 所有の正は Epic 側。セーブには書かず、「そのセッションの間だけ解放」として持ち、退出時に破棄する。
- ラウンド開始時と途中参加時に、プレイヤー × 具象 Entitlement 型ごとに spawn して `GetPurchasedEntitlements(Player, Type)` で確認する。戻り値は配列で、所有数は `Result[0](1) > 0` のように要素 tuple の 2 番目で判定する。
- 確認は**参加時に 1 回だけ**にする。「型ごとに spawn した監視の中で、毎回全型の確認をやり直す」形にすると、型数 E に対して 1 人あたり E² 回の `GetPurchasedEntitlements` になる（コードを読んで見つけた作り。未検証）。商品の型に共通の中間抽象クラス（`class<abstract>(entitlement)`）を作って渡せば 1 回の呼び出しで派生がまとめて返る可能性がある（digest のコメントは「基底の `entitlement` を渡すと返らない」とだけ言う）。中間クラスで返るかは未検証なので、実機で確かめる。
- 続けて `GetEntitlementsChangedEvent(Player, Type).Await()` のループで変化を監視する（島の外・別セッションでの購入も反映できる）。`Await()` の戻り値の 2 番目が変化の配列で、各要素の `Quantity > 0` なら解放する。ループはプレイヤーの退出イベントと race して終わらせる。
- 所有確認の完了後に、装備の復元をもう一度走らせる（参加直後の復元は確認より先に走るため）。
- 返金・取り消しへの対応は、確かめられた手順が無い。変化の監視で「`Quantity > 0` で解放」だけにしている例では、`Quantity` が 0 になったときに再ロックする処理が無い（監視を使わず参加時の確認だけの例もある）。
- 未検証: 返金・取り消しのときに `GetEntitlementsChangedEvent` が発火するか、そのとき `Quantity` が 0 になるかは確かめていない。対応するなら「`Quantity <= 0` で解放を取り消す」を足し、公開された島で確かめる。

### 4. 検証項目
- Offer と Entitlement が 1 対 1 で対応しているかを機械的に確認する（offer の module 名と `EntitlementType` の module 名の一致を grep で検査する等）。
- `/Fortnite.com/Marketplace` は非推奨（警告 2009）。`/UnrealEngine.com/Marketplace` を使う（[ApiVersionMigration](ApiVersionMigration.md)）。v43.00 の digest では `/Fortnite.com/Marketplace` のモジュール全体が `/UnrealEngine.com/Marketplace` への `@deprecated` の別名（`ConsumeEntitlement` を含む 17 件）になっている。
- **オファーを買わせるインタラクトを自前で作る前に、標準の `offer_interactable_component`（`/UnrealEngine.com/Marketplace`、`interactable_component` の派生。`@editable var Offer:offer`）で足りるか確かめる**（v43.00 の digest）。購入済み判定・購入 UI の表示まで標準側が持つ。実機での挙動は未検証。

### 5. クエスト（v43 の Progression API）と報酬
- v43.00 で Progression API が再設計された（`/Verse.org/Progression`・`/UnrealEngine.com/Progression`・`/Fortnite.com/Progression`、`@available {MinUploadedAtFNVersion := 4300}`）。v42 の書き方はコンパイルエラーになる（ビルドで確認（v43.00）→ [ApiVersionMigration](ApiVersionMigration.md) の 2）。
- 構成（digest）:
  - `quest` は `objective` のサブクラス。`basic_quest` は `quest` + `has_objective` + `has_quest_rewards` で、`Objective` が完了すると自動で完了し、成功で終わったときだけ `Rewards` を配る。
  - quest は必ず 1 つの `quest_collection` に属する（アーキタイプで `Collection` を指定する。無いと 3600）。Fortnite のクエスト画面に出すなら `fort_quest_collection` に入れる。
  - `basic_quest` 自身には `Name` / `Description` / `ShortDescription` / `Icon` が無い。表示の情報は `has_quest_presentation`（`has_icon` + `has_description`）を実装して持たせる。
  - 報酬は `quest_reward` の派生（`entitlement_quest_reward` もその 1 つ）。報酬の変更は `SetRewards(...)`（`set Quest.Rewards` は 3509）。
  - `Join` / `Abandon` / `Activate` / `Complete` は `<decides>` ではなく result を返す。`GetSuccess[]` / `GetError[]` で確かめる。

#### 実機で確かめた動き（片側だけ確認（v43.00））
- **参加**: `fort_quest_collection{}` に入れた quest に、`agent_quest_participant{Agent := Player}` と `quest_participant_info{}` で `Join` すると成功し、`OnJoin` が呼ばれる。`quest_participant_info{}` の既定は Contribute / Observe / Receive がすべて true。
- **進捗**: `progress_objective` は Progress が `RequiredProgress` 以上になると自動で Complete になる。Activate していなくても `SetProgress` で Complete になる（境界の注意 → [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md) の 7d）。
- **完了と報酬**: objective が完了すると `basic_quest` も Complete になり、`quest_reward.OnGrant` が自動で呼ばれる（自作の `quest_reward` の派生で確認。参加者 1 人で Memberships 1 件）。自分で `GrantRewards` を呼ばなくてよい。
- **放棄**: `Abandon` は ok を返し、`OnAbandon` が呼ばれる。quest 自体は Active のまま（他の参加者のために続く）。
- **objective の状態**: 2 回目の `Activate` は err。`Complete` は 2 回目も ok で、`OnComplete` がもう一度呼ばれる（冪等ではない）。Activate していない objective にも `Complete` が通る。`CompleteEvent` は届く。
- **表示**: `has_quest_presentation` を実装したら、`ShowNotification` / `AllowFavorite` / `Categories` と `Icon` / `Name` / `Description` / `ShortDescription` をアーキタイプで必ず初期化する（無いと 3600）。`SetShowNotification` / `SetAllowFavorite` は効く（false で作って true にすると読み返しも true）。`quest_reward` の派生も `Icon` / `Name` / `Description` / `ShortDescription` の初期化が要る。

クエストを作って参加させる関数（型チェック済み・v44.00。実行時の動きは本文の印のとおり）。呼び出し側は戻り値の `progress_objective` を受け取り、`SetProgress` で進める。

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
    Goal   # advance progress with Goal.SetProgress(...). When it reaches 5 the quest completes and the reward is granted
```
- `Complete` は冪等ではないので、自分で完了させる処理は `State` が Complete でないことを確かめてから呼ぶ。報酬を `OnComplete` で配る自作 objective は二重に配る。
- 完了を待つ処理は `Quest.CompleteEvent` や collection の `CompleteEvent` を使う。`race { 進捗更新 / 完了イベント.Await() }` の構成はそのまま使える。
- v43.00 時点で未検証: クエスト画面に実際に出るか（画面では見ていない）、`Receive` を false にした参加者が報酬から外れるか、`entitlement_quest_reward` で実際に entitlement が付くか。

### 6. 「一度買えば持ち続ける」アイテムは entitlement で所有を判定する（ビルドと起動ログで登録を確認（v43.10）。購入は実機では見ていない）
- 所有はセーブではなく entitlement の有無で決める。参加時と、アイテムを外す場面（区画からの退出など）で「所有していて手元に無ければ 1 個渡す」。
- 既存の消耗品版をプレハブ複製して作るときは、アイテムの ID を必ず別にする（同じ ID だと個数の保存が消耗品版とぶつかる）。使っても減らないので、使用間隔を長めにして連打を防ぐ。
- 表示名を変える派生は、`description_component` のフィールドの既定値上書きではなく `OnAddedToScene` で設定する（[01_VerseLanguage/InheritanceAndOverride](../01_VerseLanguage/InheritanceAndOverride.md) の 7）。

### 7. 所有判定は 1 か所に寄せる（片側だけ確認（コードの読み取り）。実機では見ていない）
- 売り切れ表示・購入ダイアログ・購入処理・持ち物メニューの所持表示・参加時の復元が、すべて同じ 1 つの関数（「解放済みか」）を見る作りにすると、関係（おまけ: S を持つなら M も持つ扱い、セット: セットを持つ＝中身すべてを持つ／中身すべてを持つ＝セットも持つ。セット自体は装備しない）をその関数に足すだけで全体に反映された。関係は `Items:[]entity`（MCP で書ける）で持ち、辿るときは循環しても止まるようにする。
- Epic の `bundle_offer`（複数の offer の束）は、中身の一部をすでに持つ人の挙動が文書に無いので使わず、セット 1 つ分の `entitlement_offer` として売った。

### 8. 購入画面のアイコン・価格・購入可否（v43.00〜v43.12）
- **購入画面（Offer）のアイコンはエディタから設定できない**。`entitlement` の `Icon` は Verse クラスの既定値で、`entitlement` は型（`concrete_subtype`）で渡すため実行時に差し替えられない。Verse が参照するテクスチャは、アセットのモジュール（`VerseAsset/Texture` など）に置く。テクスチャが digest に出ない間は、Verse を変えずに `BuildAll`（空配列）→ digest に出るのを確かめてから Verse を追加する。片側だけ確認（実装後のビルドの失敗と再起動を経て確認）。
- 表示用の金額を `@editable` で持つと、Epic 側の実際の値段とずれる。Offer の中の `Price` を正とする。
- **V-Bucks の残高は Verse から読めない**（v43.12 時点）。買えるかは Epic の購入画面が判定する。UI は V-Bucks 商品は常に購入ボタンを出し、ゲーム内通貨の商品だけ「足りない」でグレーにするのが実装できる範囲。片側だけ確認。
- ゲームプレイに影響する商品（倍率のある装備が手に入る物）は `ConsequentialToGameplay` を true にする（申告）。「保存済みの進行フラグが立つまで購入不可」の条件口を商品に持たせると、準備中の商品を表示だけして売らない出し分けができる。
- 公開前の点検（名前の禁止語、全言語の翻訳）→ [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)。

### 9. 一度買えば持ち続ける商品は、購入記録から毎回配り直す（片側だけ確認（コードの読み取り））
- `Consumable=false` の商品は、入場時・購入状況の確認時・区画から出たときに、持ち物に無ければ配る。セーブデータには入れず、購入記録だけが残る。
- 「動かない人が特定のアイテムを持っている」という手がかりは、テスト購入歴（非公開版での購入を含む）のあるアカウントという意味になる。MCP の付与ツールで付けた物は保存されない（購入記録ではないので、次の入場で消える）。

## アンチパターン
- 基底 `entitlement` を所有確認に渡す。
- V-Bucks 商品の所有をセーブに書く。
- `BuyOffer` を同期的に待ってハンドラを塞ぐ／連打を許す。

## 関連
- [ApiVersionMigration](ApiVersionMigration.md)
- [MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)
- [01_VerseLanguage/ApiBehaviorGotchas](../01_VerseLanguage/ApiBehaviorGotchas.md)
