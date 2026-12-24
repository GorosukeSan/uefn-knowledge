# UnrealEngine（`/UnrealEngine.com`）の API 目次

> 要約: UnrealEngine（`/UnrealEngine.com`）の API 目次
> 対象: UEFN v44.10 ／ モジュール:

### `/UnrealEngine.com/Progression`
- [entitlement_quest_reward](entitlement_quest_reward/README.md)（class、関数 1） — 対象の各参加者に `Entitlement` を `Quantity` 個付与する `quest_reward`。
- [progress_objective](progress_objective/README.md)（class、関数 3） — 必要な閾値に向かう数値の進捗を追跡し、`Progress >= RequiredProgress` で完了する `objective`。
- [basic_quest](basic_quest/README.md)（class、関数 10） — `Objective` が完了すると自動で完了し、報酬を付与する抽象クエスト。`quest`・`has_objective`・`has_quest_rewards` を継承・実装する。
- [has_quest_rewards](has_quest_rewards/README.md)（interface、関数 4） — 報酬リスト `Rewards` を持つクエストが実装するインターフェース。
- `quest_reward_error`（class） — 報酬を付与できないときに返されるエラー（抽象クラス）。
- [quest_reward_grant_event_data](quest_reward_grant_event_data/README.md)（struct） — `quest_reward.GrantEvent` が届けるデータ構造体。報酬 `Reward` と受け取り手 `Recipients` を持つ。
- [quest_reward](quest_reward/README.md)（class、関数 5） — クエストが参加者へ渡す報酬の単位を表す抽象クラス。サブクラス化してアイテムなどを付与する。付与イベント `GrantEvent` を持つ。
- [quest_category](quest_category/README.md)（class） — クエストの集合を表すカテゴリ（主に UI 用）。`has_icon`・`has_description` を継承し、並び順 `SortOrder` と親 `Parent` を持つ。
- [has_quest_presentation](has_quest_presentation/README.md)（interface、関数 3） — クエストの表示設定を制御するためにクエストに実装するインターフェース。通知表示、お気に入りの可否、カテゴリを持つ。

### `/UnrealEngine.com/Conversations`
- [モジュール直下](Conversations/README.md)（関数 4、値 0）
- [ai_error](ai_error/README.md)（class） — AIの会話が失敗した理由を表すエラー。混雑・時間切れ・内容・長さの4種類に分かれる。
- [prompt_binding_definition](prompt_binding_definition/README.md)（struct） — セッションに登録する機能を記述する構造体。`Name` と `Description` がモデルに渡される。
- [ai_session](ai_session/README.md)（class、関数 3） — AI セッションの状態（会話履歴、固定エントリ、登録された機能）を管理するクラス。
- [persona_interruption_rule](persona_interruption_rule/README.md)（enum） — 処理中のペルソナにプロンプトを送ろうとしたときの扱いを定義する列挙型（`enum<open>`）。
- [persona_component](persona_component/README.md)（class、関数 5） — NPC のペルソナを扱うコンポーネント。性格 `Personality`、声 `Voice`、割り込みルール、聞き取り開始・終了のイベントなどを持つ。
- [voice_model](voice_model/README.md)（class） — ペルソナがテキストを音声に変換するときの声を表す抽象基底クラス。
- [brite_bomber_voice](brite_bomber_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `brite_bomber_voice`（`voice_model` を継承）。声質は「Comic, High, Warm」。
- `elmira_voice`（class） — ペルソナの音声合成に使う声モデル `elmira_voice`（`voice_model` を継承）。声質は「Refined, Med, Warm」。
- `helsie_midnight_voice`（class） — ペルソナの音声合成に使う声モデル `helsie_midnight_voice`（`voice_model` を継承）。声質は「Glamorous, Animated, warm」。
- [mancake_voice](mancake_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `mancake_voice`（`voice_model` を継承）。声質は「Tough, Low, Gravelly」。
- `munitions_master_voice`（class） — ペルソナの音声合成に使う声モデル `munitions_master_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- [peely_voice](peely_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `peely_voice`（`voice_model` を継承）。声質は「Refined, Med, Natural」。
- `terns_voice`（class） — ペルソナの音声合成に使う声モデル `terns_voice`（`voice_model` を継承）。声質は「Narrator, Low, Warm」。
- `lexa_hexbringer_voice`（class） — ペルソナの音声合成に使う声モデル `lexa_hexbringer_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- `battle_gamer_mae_voice`（class） — ペルソナの音声合成に使う声モデル `battle_gamer_mae_voice`（`voice_model` を継承）。声質は「Whimsical, Med, Warm」。
- `halley_voice`（class） — ペルソナの音声合成に使う声モデル `halley_voice`（`voice_model` を継承）。声質は「Tough, Med, Natural」。
- `aura_voice`（class） — ペルソナの音声合成に使う声モデル `aura_voice`（`voice_model` を継承）。声質は「Tough, Low, Natural」。
- `brute_gunner_voice`（class） — ペルソナの音声合成に使う声モデル `brute_gunner_voice`（`voice_model` を継承）。声質は「Cinematic, Med, Natural」。
- `field_commander_voice`（class） — ペルソナの音声合成に使う声モデル `field_commander_voice`（`voice_model` を継承）。声質は「Comic, Med, Natural」。
- [ziggy_voice](ziggy_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `ziggy_voice`（`voice_model` を継承）。声質は「Cinematic, High, Natural」。
- [haylee_skye_voice](haylee_skye_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `haylee_skye_voice`（`voice_model` を継承）。声質は「Whimsical, Med, Natural」。
- `orin_voice`（class） — ペルソナの音声合成に使う声モデル `orin_voice`（`voice_model` を継承）。声質は「Comic, High, Natural」。
- `moxie_voice`（class） — ペルソナの音声合成に使う声モデル `moxie_voice`（`voice_model` を継承）。声質は「Narrator, Med, Warm」。
- [kor_voice](kor_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `kor_voice`（`voice_model` を継承）。声質は「Narrator, Low, Warm」。
- `clover_swift_voice`（class） — ペルソナの音声合成に使う声モデル `clover_swift_voice`（`voice_model` を継承）。声質は「Cinematic, Med, Warm」。
- `chase_voice`（class） — ペルソナの音声合成に使う声モデル `chase_voice`（`voice_model` を継承）。声質は「Comic, High, Natural」。
- [fishstick_voice](fishstick_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `fishstick_voice`（`voice_model` を継承）。声質は「Cinematic, Med, Natural」。
- `guild_voice`（class） — ペルソナの音声合成に使う声モデル `guild_voice`（`voice_model` を継承）。声質は「Refined, Med, Warm」。
- `sunspot_voice`（class） — ペルソナの音声合成に使う声モデル `sunspot_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- [the_imagined_voice](the_imagined_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `the_imagined_voice`（`voice_model` を継承）。声質は「Tough, High, Warm」。
- [red_ruin_joni_voice](red_ruin_joni_voice/README.md)（class） — ペルソナの音声合成に使う声モデル `red_ruin_joni_voice`（`voice_model` を継承）。声質は「Tough, High, Natural」。
- `nezumi_voice`（class） — ペルソナの音声合成に使う声モデル `nezumi_voice`（`voice_model` を継承）。声質は「Glamorous, Low, Natural」。
- `magnus_voice`（class） — ペルソナの音声合成に使う声モデル `magnus_voice`（`voice_model` を継承）。声質は「Glamorous, Med, Natural」。
- [ai_description_attribute](ai_description_attribute/README.md)（class） — 説明文 `Description` を持つ、AI 向けの説明用アトリビュート（`attribute` を継承）。

### `/UnrealEngine.com/Marketplace`
- [モジュール直下](Marketplace/README.md)（関数 10、値 0）
- [entitlement](entitlement/README.md)（class） — 課金システムが追跡するエンタイトルメント。`has_icon`・`has_description` を継承し、最大所持数、消費型か、ランダムアイテム購入か、ゲームプレイに影響するかなどを持つ。
- [offer](offer/README.md)（class、関数 1） — プレイヤーにエンタイトルメントを販売するためのオファーを表す抽象クラス。`entitlement_offer` と `bundle_offer` がある。
- [entitlement_offer](entitlement_offer/README.md)（class） — 個々の `entitlement` を購入可能にする `offer`。
- [bundle_offer](bundle_offer/README.md)（class） — 複数の `offer` を1つの購入可能なオファーにまとめる `bundle_offer`。含まれるオファーの一覧 `Offers` を持つ。
- [entitlement_change](entitlement_change/README.md)（class、関数 1） — 数量が変化したエンタイトルメントを表すパラメトリッククラス。対象 `Entitlement`、数量 `Quantity`、変化量 `Change` を持つ。
- [offer_interactable_component](offer_interactable_component/README.md)（class、関数 4） — `interactable_component` を継承するオファー用のインタラクション。成功イベントのハンドル `SucceededEventHandle` を持つ。
- [price_vbucks](price_vbucks/README.md)（class） — V-Bucksの値段を表す型。`offer`の`Price`に入れる。

### `/UnrealEngine.com/Itemization`
- [アイテム操作のエラー](Itemization/ItemErrors.md)（class 4 個） — `add_item_error`・`remove_item_error`・`equip_item_error`・`unequip_item_error`
- [add_item_result](add_item_result/README.md)（class） — アイテム追加の結果を表すクラス。追加されたアイテム（`AddedItems`）と変更されたアイテム（`ModifiedItems`）を持つ。
- [remove_item_result](remove_item_result/README.md)（class） — アイテム削除の結果を表すクラス。`Inventory`、削除量 `RemovedAmount`、削除されたアイテム、変更されたアイテムを持つ。
- [equip_item_result](equip_item_result/README.md)（class） — アイテム装備の結果を表すクラス。対象の `Item` を持つ。
- [unequip_item_result](unequip_item_result/README.md)（class） — アイテム装備解除の結果を表すクラス。対象の `Item` を持つ。
- [find_inventory_event](find_inventory_event/README.md)（class） — アイテム追加時に最初に使う `scene_event`で、最適なインベントリを探す。`ItemComponent`、選ばれたインベントリ、その優先度を持つ。
- [add_item_query_event](add_item_query_event/README.md)（class、関数 1） — アイテム追加時に使う `scene_event`。まず `find_inventory_event` で最適なインベントリを探し、その後この問い合わせで追加の可否などを確認する。`Item`・`Inventory`・`Errors` を持つ。
- [remove_item_query_event](remove_item_query_event/README.md)（class、関数 1） — アイテム削除を拒否できる `scene_event`。インベントリからその祖先へ上向きに送られる。`Item`・`Inventory`・`Errors` を持つ。
- [inventory_component](inventory_component/README.md)（class、関数 12） — アイテムを保持するコンポーネント。アイテムの追加・削除・装備・装備解除のイベントを持つ。
- [item_category](item_category/README.md)（class） — アイテムを分類するために使う `item_category`。
- [change_equipped_result](change_equipped_result/README.md)（class） — 装備変更の結果を表すクラス。対象の `ItemComponent` と装備されたかどうか `IsItemEquipped` を持つ。
- [change_inventory_result](change_inventory_result/README.md)（class） — インベントリ変更の結果を表すクラス。`ItemComponent`、変更前 `PreviousInventory`、変更後 `CurrentInventory` を持つ。
- [equip_item_query_event](equip_item_query_event/README.md)（class、関数 1） — アイテム装備時に使う `scene_event`で、装備を拒否（拒否権の行使）できる。`Item` と `Errors` を持つ。
- [unequip_item_query_event](unequip_item_query_event/README.md)（class、関数 1） — アイテム装備解除時に使う `scene_event`で、装備解除を拒否できる。`Item` と `Errors` を持つ。
- [item_component](item_component/README.md)（class、関数 10） — アイテムとして扱うエンティティに付けるコンポーネント。インベントリ操作に必須。インベントリ変更と装備変更のイベントを持つ。
- [item_owner_pose_modifier_component](item_owner_pose_modifier_component/README.md)（class） — アイテムの所有者のポーズデータを設定するコンポーネント。

### `/UnrealEngine.com/WebAPI`
- [モジュール直下](WebAPI/README.md)（関数 1、値 0）
- `client_id`（class） — ライセンスされたユーザーが自分のモジュールで派生版を作って使う抽象クラス `client_id`。
- [client](client/README.md)（class、関数 1） — クライアントを表すクラス（`<internal>`）。
- [body_response](body_response/README.md)（class、関数 1） — 応答の本文を表す `response` の派生クラス（`<internal>`）。

### `/UnrealEngine.com/Social`
- [モジュール直下](Social/README.md)（関数 1、値 0）
- [party_member_info](party_member_info/README.md)（class） — パーティメンバーごとの情報を表すクラス（`member_info_interface` を継承）。将来のバージョンでフィールドが追加される可能性がある。

### `/UnrealEngine.com/LootPools`
- [loot_context](loot_context/README.md)（class） — ルートが要求されたとき `loot_pool` に渡されるデータ。要求者 `Instigator` と所有者 `Owner` を持つ。
- [lootable_component](lootable_component/README.md)（class、関数 1） — リクエストに応じてルートを返せるエンティティ用のコンポーネント（抽象）。
- [loot_pool](loot_pool/README.md)（class、関数 1） — ルートを生成するクラスすべての基底クラス（抽象）。
- [basic_lootable_component](basic_lootable_component/README.md)（class、関数 4） — ルートプールと選択の仕組みを持つ `lootable_component`。選択時にルートプールを呼び出してルートを返す。
- [loot_weight_calculator](loot_weight_calculator/README.md)（class、関数 1） — `weighted_loot_entry` の選択ウェイトを計算する抽象クラス。サブクラスで `GetWeight` をオーバーライドする。
- [loot_weight_calculator_fixed](loot_weight_calculator_fixed/README.md)（class、関数 1） — すべての `loot_context` に対して同じウェイトを返す `loot_weight_calculator`。
- [loot_roll_calculator](loot_roll_calculator/README.md)（class、関数 1） — `weighted_loot_pool` が1回の `SelectLoot` 呼び出しで行う選択回数を計算する抽象クラス。
- [loot_roll_calculator_fixed](loot_roll_calculator_fixed/README.md)（class、関数 1） — すべての `loot_context` に対して同じ選択回数を返す `loot_roll_calculator`。
- [weighted_loot_entry](weighted_loot_entry/README.md)（class、関数 2） — `weighted_loot_pool` の1つの選択肢を表す抽象クラス。選択ウェイトと、任意の回数制限を持つ。
- [weighted_loot_entry_item](weighted_loot_entry_item/README.md)（class、関数 1） — 選ばれたときに `EntityType` の新しいインスタンスを返す `weighted_loot_entry`。
- [weighted_loot_entry_pool](weighted_loot_entry_pool/README.md)（class、関数 1） — 選ばれたときに、入れ子の `loot_pool` から選んだルートを返す `weighted_loot_entry`。
- [weighted_loot_pool](weighted_loot_pool/README.md)（class、関数 4） — `Options` から重み付き乱数で選択する `loot_pool`。ウェイトが高い選択肢ほど選ばれやすい。

### `/UnrealEngine.com/JSON`
- [モジュール直下](JSON/README.md)（関数 1、値 0）
- [value](value/README.md)（class、関数 6） — 汎用の値を表す `value` クラス。

### `/UnrealEngine.com/ControlInput`
- [モジュール直下](ControlInput/README.md)（関数 1、値 0）
- [input_events](input_events/README.md)（class、関数 1） — 入力イベントをまとめたコンテナ（パラメトリッククラス）。旧モジュールのもので、代わりに `/Verse.org/Input` の `input_events` を使う。
- [player_input](player_input/README.md)（class、関数 3） — プレイヤーごとの入力管理クラス。旧モジュールのもので、代わりに `/Verse.org/Input` の `player_input` を使う。

### `/UnrealEngine.com/HealthPipeline`
- [health_adjustment_tag](health_adjustment_tag/README.md)（class） — 体力調整を分類するタグの基底型（`tag` を継承）。
- [damage_tag](damage_tag/README.md)（class） — 調整やその結果エントリがダメージであることを示す `health_adjustment_tag`。
- [healing_tag](healing_tag/README.md)（class） — 調整やその結果エントリが回復であることを示す `health_adjustment_tag`。
- [health_pool_tag](health_pool_tag/README.md)（class） — 体力プールの識別を表すタグ。プールの種類ごとにサブクラスを定義して使う。
- [health_adjustment_context](health_adjustment_context/README.md)（class） — 体力調整パイプラインに渡されるコンテキスト。発生源 `Instigator` と寄与者 `Contributors` を持つ。
- [health_adjustment_entry](health_adjustment_entry/README.md)（class） — 適用する体力の変化量 `HealthDelta` と、調整の種類を表すカテゴリ `Categories` をまとめたクラス。
- [health_adjustment_result_entry](health_adjustment_result_entry/README.md)（class） — 1つのプールに適用された調整の一部分。変化量 `HealthDelta`、プールのタグ `PoolTag`、カテゴリ `Categories` を持つ。
- [health_adjustment_result](health_adjustment_result/README.md)（class） — 処理された体力調整イベントの結果。プールごとの結果 `Results` と余り `Excess` を持つ。
- [health_adjustment_event](health_adjustment_event/README.md)（class） — 体力調整を表す抽象の `scene_event`。送信側が作って `entity.SendUp` で届け、受信側が処理する。`Context`・`Entries`・`Modifiers`・`Result` を持つ。
- [damage_event](damage_event/README.md)（class） — ダメージとして届けられる体力調整イベント（`health_adjustment_event` を継承）。受信側でキャストして区別する。
- [healing_event](healing_event/README.md)（class） — 回復として届けられる体力調整イベント（`health_adjustment_event` を継承）。受信側でキャストして区別する。
- [health_pool_entry](health_pool_entry/README.md)（class、関数 1） — ダメージ・回復を受ける体力のプール。識別子は `Tag` で、ダメージ用・回復用のモディファイアを持つ。
- [health_component](health_component/README.md)（class、関数 9） — 既定の体力コンポーネント。順序付きの体力プールに対してダメージと回復の `scene_event` を処理する。ダメージ・回復のモディファイアや `OnDamaged`・`OnHealed`・`OnDied` を持つ。
- [health_adjustment_modifier](health_adjustment_modifier/README.md)（class、関数 3） — 個々の調整エントリを評価して変更後のエントリを返すモディファイア（`modifier(health_adjustment_entry)` を継承）。`Context`・`Target`・`Pool` を持つ。
- [health_adjustment_modifier_stack](health_adjustment_modifier_stack/README.md)（class、関数 3） — 体力調整モディファイアを順番に適用するスタック。それ自体もモディファイアなので入れ子にできる。

### `/UnrealEngine.com/BasicShapes`

### `/UnrealEngine.com/Characters`

### `/UnrealEngine.com/Characters/Cosmetics`
- [モジュール直下](Cosmetics/README.md)（関数 0、値 1）
- [cosmetic_category](cosmetic_category/README.md)（class） — cosmetic の loadout にある 1 つの枠（スロット）。カテゴリは一意で名前を持つモジュールレベルのインスタンスで、同一性（identity）で比較される。
- [cosmetic_style](cosmetic_style/README.md)（class） — cosmetic を表示するときのスタイル。Fortnite や LEGO など。スタイルは一意で名前を持つモジュールレベルのインスタンスで、同一性（identity）で比較される。
- [cosmetic](cosmetic/README.md)（class、関数 4）
- [cosmetic_loadout_component](cosmetic_loadout_component/README.md)（class、関数 2） — ベースとなるキャラクターの entity に付く。
- `cosmetic_component`（class） — entity が cosmetic であることを示す。cosmetic_prefab では、cosmetic の見せ方を担う icon_component と description_component と組み合わせる。
- [cosmetic_prefab](cosmetic_prefab/README.md)（class） — cosmetic 用の entity prefab。icon_component と description_component が、cosmetic のアイコン、名前、説明文を提供する。

### `/UnrealEngine.com/Characters/Cosmetics/Outfits`
- [モジュール直下](Outfits/README.md)（関数 0、値 1）

### `/UnrealEngine.com/Abilities`
- [ability_context](ability_context/README.md)（class） — アビリティの起動時に渡されるデータ。誰が発動したか（`Instigator`）、誰が協力したか（`Participants`）、何に当たったか（`Targets`）を持つ。
- [ability_effect](ability_effect/README.md)（class） — アビリティやゲームプレイのロジックを一か所で扱うためのプレハブ（`entity` を継承）。`AbilityComponent` を持つ。
- [ability](ability/README.md)（class、関数 5） — シーングラフ上にあり、アビリティの高レベルな記述を表す抽象クラス（`has_icon` を継承）。使用開始・終了のイベント、有効なエフェクト、アイコンなどを持つ。
- `cancel_reason`（class） — エフェクトが終了した理由を示す軽量なタグ（抽象クラス）。
- [ability_effect_component](ability_effect_component/README.md)（class、関数 5） — アビリティのプレハブエンティティに必ず付くコンポーネント。アビリティのライフサイクルを扱い、`Context` と `Ability` を持つ。

### `/UnrealEngine.com/Temporary`
- [モジュール直下](Temporary/README.md)（関数 1、値 0）

### `/UnrealEngine.com/Temporary/SpatialMath`
- [モジュール直下](SpatialMath/README.md)（関数 33、値 2）
- [rotation](rotation/README.md)（struct、関数 20） — 3次元空間での向きの変化を抽象的に表す構造体 `rotation`。
- [transform](transform/README.md)（struct） — スケール・回転・平行移動をこの順で適用した組み合わせを表す構造体 `transform`。
- [vector3](vector3/README.md)（struct、関数 7） — `float` 成分を持つ3次元ベクトルの構造体（`Temporary/SpatialMath` 版）。

### `/UnrealEngine.com/Temporary/UI`
- [モジュール直下](UI/README.md)（関数 17、値 0）
- [vector2](vector2/README.md)（struct、関数 5） — `float` 成分を持つ2次元ベクトルの構造体。
- [vector2i](vector2i/README.md)（struct） — `int` 成分を持つ2次元ベクトルの構造体。
- [player_ui](player_ui/README.md)（class、関数 3） — プレイヤーの UI に `widget` を追加・削除するための主なインターフェース。
- [widget](widget/README.md)（class、関数 6） — プレイヤーの画面に描かれるすべての UI 要素の基底クラス。
- [player_ui_slot](player_ui_slot/README.md)（struct） — `widget` を作成するときの設定構造体。`ZOrder` と入力モード `InputMode` を持つ。
- [ui_input_mode](ui_input_mode/README.md)（enum） — `widget` が入力を消費するモードを表す列挙型。
- [widget_message](widget_message/README.md)（struct） — `widget` が発するイベントに渡されるパラメータ構造体。`Player` と `Source` を持つ。
- [widget_visibility](widget_visibility/README.md)（enum） — `widget.SetVisibility` で、ウィジェットをどう表示するかを決める列挙型。
- [orientation](orientation/README.md)（enum） — `widget` の向き（縦・横）を表す列挙型。
- [horizontal_alignment](horizontal_alignment/README.md)（enum） — `widget` の水平方向の配置モードを表す列挙型。
- [vertical_alignment](vertical_alignment/README.md)（enum） — `widget` の垂直方向の配置モードを表す列挙型。
- [anchors](anchors/README.md)（struct） — `widget` の親に対する位置とサイズを決めるアンカーを表す構造体。最小側 `Minimum` と最大側 `Maximum` を持つ。
- [margin](margin/README.md)（struct） — `widget` と隣接要素との外側の間隔を各辺ごとに指定する構造体。`Left`・`Top`・`Right`・`Bottom` を持つ。
- [button](button/README.md)（class、関数 4） — 単一の子ウィジェットスロットを持つコンテナで、クリックされると OnClick イベントを発するボタンウィジェット。`Slot` と `TriggeringInputAction` を持つ。
- [button_slot](button_slot/README.md)（struct） — `button` ウィジェット用のスロット構造体。子ウィジェット、水平・垂直の配置、パディングを持つ。
- [canvas](canvas/README.md)（class、関数 2） — ウィジェットを任意の位置に配置できるコンテナウィジェット。スロットの一覧 `Slots` を持つ。
- [canvas_slot](canvas_slot/README.md)（struct） — `canvas` ウィジェット用のスロット構造体。アンカー、オフセット、内容へのサイズ合わせ、配置、`ZOrder`、`Widget` を持つ。
- [color_block](color_block/README.md)（class、関数 6） — 単色を表示するウィジェット。色・不透明度・希望サイズの初期値を持つ。
- [image_tiling](image_tiling/README.md)（enum） — 画像のタイリング方法を表す列挙型。
- [texture_block](texture_block/README.md)（class、関数 8） — テクスチャを表示するウィジェット。画像・ティント・希望サイズ・タイリングの初期値を持つ。
- [material_block](material_block/README.md)（class、関数 6） — マテリアルを表示するウィジェット。画像・ティント・希望サイズの初期値を持つ。
- [overlay](overlay/README.md)（class、関数 2） — ウィジェットを重ねて表示するオーバーレイコンテナ。スロットの一覧 `Slots` を持つ。
- [overlay_slot](overlay_slot/README.md)（struct） — `overlay` ウィジェット用のスロット構造体。子ウィジェット、水平・垂直の配置、パディングを持つ。
- [stack_box](stack_box/README.md)（class、関数 2） — ウィジェットを縦または横に並べるスタックボックスのコンテナ。スロットの一覧と向き `Orientation` を持つ。
- [stack_box_slot](stack_box_slot/README.md)（struct） — `stack_box` ウィジェット用のスロット構造体。子ウィジェット、配置、パディング、配分 `Distribution` を持つ。
- [text_justification](text_justification/README.md)（enum） — テキストの揃え（左など）を表す列挙型。
- [text_overflow_policy](text_overflow_policy/README.md)（enum） — テキストがはみ出したときの扱い（クリップ、省略記号など）を表す列挙型。
- [text_wrapping_policy](text_wrapping_policy/README.md)（enum） — テキストの折り返し方針を表す列挙型。
- [text_base](text_base/README.md)（class、関数 12） — テキスト系ウィジェットの抽象基底クラス。テキスト・色・サイズ・不透明度・揃え・はみ出し方の初期値を持つ。

### `/UnrealEngine.com/Temporary/Curves`
- [editable_curve](editable_curve/README.md)（class、関数 1） — 編集可能なカーブを表す `editable_curve`（`class<final><concrete>`）。

### `/UnrealEngine.com/Temporary/Diagnostics`
- [debug_draw_duration_policy](debug_draw_duration_policy/README.md)（enum） — デバッグ描画の持続時間ポリシーのプリセットを表す列挙型。
- `debug_draw_channel`（class） — デバッグ描画のチャンネルを定義するための基底クラス（抽象）。
- [debug_draw](debug_draw/README.md)（class、関数 13） — 画面にデバッグ用の図形を描画するクラス。描画チャンネル `Channel` を持つ。
- [log_level](log_level/README.md)（enum） — 各種ログコマンドで使えるログレベルを表す列挙型。
- `log_channel`（class） — ログチャンネルを定義するための基底クラス（抽象）。ログへの出力時にチャンネルを指定する。
- [log](log/README.md)（class、関数 2） — 既定のログにメッセージを送るクラス。ログチャンネル `Channel` と既定のログレベル `DefaultLevel` を持つ。

### `/UnrealEngine.com/Assets`
- [モジュール直下](Assets/README.md)（関数 1、値 0）
