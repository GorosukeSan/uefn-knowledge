# UnrealEngine（`/UnrealEngine.com`）の API 目次

> 要約: 画面の部品、体力、アイテム、会話など、Verseの型と関数の一覧です。`/UnrealEngine.com`の中を、モジュールごとに並べています。
> 対象: UEFN v44.10 ／ モジュール:

## `/UnrealEngine.com/Progression`
- [entitlement_quest_reward](entitlement_quest_reward/README.md)（class、関数 1） — クエストの報酬として、entitlementを渡します。
- [progress_objective](progress_objective/README.md)（class、関数 3） — 「10個集める」のように、数で進む目標です。
- [basic_quest](basic_quest/README.md)（class、関数 10） — 「目標を達成したら報酬がもらえる」という、よくある形のクエストです。
- [has_quest_rewards](has_quest_rewards/README.md)（interface、関数 4） — 報酬の一覧を持つクエストのインターフェースです。
- `quest_reward_error`（class） — 報酬を付与できないときに返されるエラー（抽象クラス）。
- [quest_reward_grant_event_data](quest_reward_grant_event_data/README.md)（struct） — 報酬を渡したときに届く情報です。どの報酬を、だれが受け取ったかが入っています。
- [quest_reward](quest_reward/README.md)（class、関数 5） — クエストの報酬1つ分です。継承して、渡す処理を`OnGrant`に書きます。
- [quest_category](quest_category/README.md)（class） — クエスト画面で、クエストをまとめる見出しです。
- [has_quest_presentation](has_quest_presentation/README.md)（interface、関数 3） — クエストを、Fortniteのクエスト画面でどう見せるかを決めるインターフェースです。

## `/UnrealEngine.com/Conversations`
- [モジュール直下](Conversations/README.md)（関数 4、値 0） — AIのNPCと声で会話するためのモジュールです。
- [ai_error](ai_error/README.md)（class） — AIの会話が失敗した理由を表すエラー。混雑・時間切れ・内容・長さの4種類に分かれる。
- [prompt_binding_definition](prompt_binding_definition/README.md)（struct） — AIのNPCに選ばせる動作の、名前と説明です。
- [ai_session](ai_session/README.md)（class、関数 3） — AIのNPCとの会話の記憶です。声に出させずに文字で答えをもらったり、会話からゲームの処理を動かしたりもできます。
- [persona_interruption_rule](persona_interruption_rule/README.md)（enum） — AIのNPCが答えている途中で話しかけられたときに、どうするかの指定です。
- [persona_component](persona_component/README.md)（class、関数 5） — 話しかけると答えるAIのNPCの、性格、声、話し方を受け持つcomponentです。
- [voice_model](voice_model/README.md)（class） — AIのNPCがしゃべるときの声です。用意された声の中から1つ選んで、`persona_component`に渡します。
- [brite_bomber_voice](brite_bomber_voice/README.md)（class） — コミカルで高く、温かい声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `elmira_voice`（class） — ペルソナの音声合成に使う声モデル `elmira_voice`（`voice_model` を継承）。声質は「Refined, Med, Warm」。
- `helsie_midnight_voice`（class） — ペルソナの音声合成に使う声モデル `helsie_midnight_voice`（`voice_model` を継承）。声質は「Glamorous, Animated, warm」。
- [mancake_voice](mancake_voice/README.md)（class） — 低くてしわがれた、たくましい声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `munitions_master_voice`（class） — ペルソナの音声合成に使う声モデル `munitions_master_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- [peely_voice](peely_voice/README.md)（class） — 上品で中くらいの高さの、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `terns_voice`（class） — ペルソナの音声合成に使う声モデル `terns_voice`（`voice_model` を継承）。声質は「Narrator, Low, Warm」。
- `lexa_hexbringer_voice`（class） — ペルソナの音声合成に使う声モデル `lexa_hexbringer_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- `battle_gamer_mae_voice`（class） — ペルソナの音声合成に使う声モデル `battle_gamer_mae_voice`（`voice_model` を継承）。声質は「Whimsical, Med, Warm」。
- `halley_voice`（class） — ペルソナの音声合成に使う声モデル `halley_voice`（`voice_model` を継承）。声質は「Tough, Med, Natural」。
- `aura_voice`（class） — ペルソナの音声合成に使う声モデル `aura_voice`（`voice_model` を継承）。声質は「Tough, Low, Natural」。
- `brute_gunner_voice`（class） — ペルソナの音声合成に使う声モデル `brute_gunner_voice`（`voice_model` を継承）。声質は「Cinematic, Med, Natural」。
- `field_commander_voice`（class） — ペルソナの音声合成に使う声モデル `field_commander_voice`（`voice_model` を継承）。声質は「Comic, Med, Natural」。
- [ziggy_voice](ziggy_voice/README.md)（class） — 映画風で高い、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- [haylee_skye_voice](haylee_skye_voice/README.md)（class） — おちゃめで中くらいの高さの、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `orin_voice`（class） — ペルソナの音声合成に使う声モデル `orin_voice`（`voice_model` を継承）。声質は「Comic, High, Natural」。
- `moxie_voice`（class） — ペルソナの音声合成に使う声モデル `moxie_voice`（`voice_model` を継承）。声質は「Narrator, Med, Warm」。
- [kor_voice](kor_voice/README.md)（class） — 低くて温かい、語り手の声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `clover_swift_voice`（class） — ペルソナの音声合成に使う声モデル `clover_swift_voice`（`voice_model` を継承）。声質は「Cinematic, Med, Warm」。
- `chase_voice`（class） — ペルソナの音声合成に使う声モデル `chase_voice`（`voice_model` を継承）。声質は「Comic, High, Natural」。
- [fishstick_voice](fishstick_voice/README.md)（class） — 映画風で中くらいの高さの、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `guild_voice`（class） — ペルソナの音声合成に使う声モデル `guild_voice`（`voice_model` を継承）。声質は「Refined, Med, Warm」。
- `sunspot_voice`（class） — ペルソナの音声合成に使う声モデル `sunspot_voice`（`voice_model` を継承）。声質は「Whimsical, High, Warm」。
- [the_imagined_voice](the_imagined_voice/README.md)（class） — たくましくて高い、温かい声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- [red_ruin_joni_voice](red_ruin_joni_voice/README.md)（class） — たくましくて高い、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
- `nezumi_voice`（class） — ペルソナの音声合成に使う声モデル `nezumi_voice`（`voice_model` を継承）。声質は「Glamorous, Low, Natural」。
- `magnus_voice`（class） — ペルソナの音声合成に使う声モデル `magnus_voice`（`voice_model` を継承）。声質は「Glamorous, Med, Natural」。
- [ai_description_attribute](ai_description_attribute/README.md)（class） — AIに埋めてもらう構造体のフィールドに、説明を付けるための属性です。

## `/UnrealEngine.com/Marketplace`
- [モジュール直下](Marketplace/README.md)（関数 10、値 0） — V-Bucksで買う商品を、島の中で売るためのモジュールです。
- [entitlement](entitlement/README.md)（class） — 島で売る商品の「持っている権利」です。何個まで持てるか、使ったら減るかと、販売の決まりに関わる申告をここに書きます。
- [offer](offer/README.md)（class、関数 1） — 売り物すべての元になる型です。値段（`Price`）を持ち、買える年齢や地域を商品ごとに制限できます。
- [entitlement_offer](entitlement_offer/README.md)（class） — 1つのentitlementに値段を付けて、買えるようにした商品です。
- [bundle_offer](bundle_offer/README.md)（class） — いくつかの商品をまとめて、1つの値段で売るための商品です。
- [entitlement_change](entitlement_change/README.md)（class、関数 1） — 持っている権利の数が変わったときに届く、変化1件分の情報です。
- [offer_interactable_component](offer_interactable_component/README.md)（class、関数 4） — 置いた物をインタラクトすると購入画面が出るcomponentです。
- [price_vbucks](price_vbucks/README.md)（class） — V-Bucksの値段を表す型です。`offer`の`Price`に入れます。

## `/UnrealEngine.com/Itemization`
- [アイテム操作のエラー](Itemization/ItemErrors.md)（class 4 個） — アイテムの追加・削除・装備・装備解除が断られたときに返る、4つのエラーの型。
- [add_item_result](add_item_result/README.md)（class） — アイテムが入った結果です。新しく増えた物と、既にある物へ足された分が分かれています。
- [remove_item_result](remove_item_result/README.md)（class） — アイテムが出ていった結果です。丸ごと出たのか、数だけ減ったのかを見分けられます。
- [equip_item_result](equip_item_result/README.md)（class） — どのアイテムを構えたかを伝える結果です。インベントリの`EquipItemEvent`で届きます。
- [unequip_item_result](unequip_item_result/README.md)（class） — どのアイテムの装備が外れたかを伝える結果です。
- [find_inventory_event](find_inventory_event/README.md)（class） — `AddItemDistribute`で「どのインベントリに入れるか」を探すときに、上から下へ送られるイベントです。
- [add_item_query_event](add_item_query_event/README.md)（class、関数 1） — アイテムが入る直前に「入れてよいか」を尋ねてくるイベントです。
- [remove_item_query_event](remove_item_query_event/README.md)（class、関数 1） — アイテムがインベントリから出る直前に「出してよいか」を尋ねてくるイベントです。
- [inventory_component](inventory_component/README.md)（class、関数 12） — アイテムをしまっておくインベントリのcomponentです。
- [item_category](item_category/README.md)（class） — アイテムの分類を表す型です。継承して、自分のゲーム用の分類を増やせます。
- [change_equipped_result](change_equipped_result/README.md)（class） — 構えたのか、しまったのかを伝える結果です。`item_component`の`ChangeEquippedEvent`で届きます。
- [change_inventory_result](change_inventory_result/README.md)（class） — アイテムがどのインベントリからどのインベントリへ移ったかを伝える結果です。
- [equip_item_query_event](equip_item_query_event/README.md)（class、関数 1） — アイテムを構える直前に「装備してよいか」を尋ねてくるイベントです。
- [unequip_item_query_event](unequip_item_query_event/README.md)（class、関数 1） — 構えたアイテムをしまう直前に「しまってよいか」を尋ねてくるイベントです。
- [item_component](item_component/README.md)（class、関数 10） — entityを「持ち物」にするcomponentです。
- [item_owner_pose_modifier_component](item_owner_pose_modifier_component/README.md)（class） — アイテムを持っている人の構え方を変えるcomponentの、土台になる型です。

## `/UnrealEngine.com/WebAPI`
- [モジュール直下](WebAPI/README.md)（関数 1、値 0） — 島から自分たちのサーバーへ問い合わせるためのモジュールです。
- `client_id`（class） — ライセンスされたユーザーが自分のモジュールで派生版を作って使う抽象クラス `client_id`。
- [client](client/README.md)（class、関数 1） — 自分たちのサーバーへ問い合わせるための窓口です。
- [body_response](body_response/README.md)（class、関数 1） — サーバーから届いた返事のうち、本文があるものです。

## `/UnrealEngine.com/Social`
- [モジュール直下](Social/README.md)（関数 1、値 0） — プレイヤーが一緒に来たパーティのメンバーを調べるモジュールです。
- [party_member_info](party_member_info/README.md)（class） — パーティのメンバー1人分の情報です。今は中身が無く、Socialの`GetLocalParty()`の戻り値の型にだけ出てきます（v44.10）。

## `/UnrealEngine.com/LootPools`
- [loot_context](loot_context/README.md)（class） — 抽選するときに渡す「誰のための、どの箱の抽選か」です。
- [lootable_component](lootable_component/README.md)（class、関数 1） — 「頼まれたら中身を返す」componentの元になる型です。
- [loot_pool](loot_pool/README.md)（class、関数 1） — 抽選プールの元になる型です。何が出るかは、派生クラスが決めます。
- [basic_lootable_component](basic_lootable_component/README.md)（class、関数 4） — 宝箱の中身を抽選するcomponentです。
- [loot_weight_calculator](loot_weight_calculator/README.md)（class、関数 1） — 候補の出やすさを、抽選のたびに計算する型です。
- [loot_weight_calculator_fixed](loot_weight_calculator_fixed/README.md)（class、関数 1） — いつも同じ重みを返す、一番簡単な決め方です。
- [loot_roll_calculator](loot_roll_calculator/README.md)（class、関数 1） — 1回の抽選で何個引くかを決める型です。派生クラスの`GetRollCount`に書きます。
- [loot_roll_calculator_fixed](loot_roll_calculator_fixed/README.md)（class、関数 1） — 1回の抽選で引く個数を、いつも同じ数にする型です。
- [weighted_loot_entry](weighted_loot_entry/README.md)（class、関数 2） — weighted_loot_poolに入れる候補1つ分の、元になる型です。
- [weighted_loot_entry_item](weighted_loot_entry_item/README.md)（class、関数 1） — 「このアイテムが、この重みで出る」という候補です。
- [weighted_loot_entry_pool](weighted_loot_entry_pool/README.md)（class、関数 1） — 選ばれたら、中にある別のプールでもう一度抽選する候補です。
- [weighted_loot_pool](weighted_loot_pool/README.md)（class、関数 4） — 候補に重みを付けて、出やすい物と出にくい物を分ける抽選プールです。

## `/UnrealEngine.com/JSON`
- [モジュール直下](JSON/README.md)（関数 1、値 0） — JSONの文字列を読むためのモジュールです。
- [value](value/README.md)（class、関数 6） — JSONの`Parse`で読んだ値です。中身が何なのかを決めて、`As…`の関数で取り出します。

## `/UnrealEngine.com/ControlInput`
- [モジュール直下](ControlInput/README.md)（関数 1、値 0） — プレイヤーの入力を受け取る、古いモジュールです。
- [input_events](input_events/README.md)（class、関数 1） — 1つの操作の入力イベントをまとめた、古いほうの型です。
- [player_input](player_input/README.md)（class、関数 3） — 操作を受け取る窓口の、古い方の型です。v44.10では非推奨なので、`/Verse.org/Input`のplayer_inputを使ってください。

## `/UnrealEngine.com/HealthPipeline`
- [health_adjustment_tag](health_adjustment_tag/README.md)（class） — 体力の増減を分類するタグの、元になる型です。
- [damage_tag](damage_tag/README.md)（class） — 体力の変化のうち、「ダメージ」だという印になるタグです。
- [healing_tag](healing_tag/README.md)（class） — 体力の変化のうち、「回復」だという印になるタグです。
- [health_pool_tag](health_pool_tag/README.md)（class） — 体力のプールに付ける名札です。種類ごとに派生クラスを1つ作ります。
- [health_adjustment_context](health_adjustment_context/README.md)（class） — ダメージや回復が「誰によるものか」を入れて送るデータです。
- [health_adjustment_entry](health_adjustment_entry/README.md)（class） — 体力を変える量と、その種類のタグを組にした物です。
- [health_adjustment_result_entry](health_adjustment_result_entry/README.md)（class） — 1つのプールに効いた分の結果です。health_adjustment_resultの`Results`に、プールごとに入っています。
- [health_adjustment_result](health_adjustment_result/README.md)（class） — ダメージや回復が、実際にどれだけ効いたかの結果です。
- [health_adjustment_event](health_adjustment_event/README.md)（class） — damage_eventとhealing_eventに共通の中身です。
- [damage_event](damage_event/README.md)（class） — health_componentを持つentityにダメージを与えるための`scene_event`です。
- [healing_event](healing_event/README.md)（class） — health_componentを持つentityを回復させる`scene_event`です。
- [health_pool_entry](health_pool_entry/README.md)（class、関数 1） — 体力の1本分です。「体力」「シールド」「アーマー」などを1本ずつ作り、health_componentの`AddHealthPool`で足します。
- [health_component](health_component/README.md)（class、関数 9） — Scene Graphのentityに体力を持たせるcomponentです。
- [health_adjustment_modifier](health_adjustment_modifier/README.md)（class、関数 3） — ダメージや回復の量を、体力に届く前に書き換える部品です。
- [health_adjustment_modifier_stack](health_adjustment_modifier_stack/README.md)（class、関数 3） — health_adjustment_modifierを順番に積んでおく入れ物です。

## `/UnrealEngine.com/BasicShapes`

## `/UnrealEngine.com/Characters`

## `/UnrealEngine.com/Characters/Cosmetics`
- [モジュール直下](Cosmetics/README.md)（関数 0、値 1） — キャラクターの見た目を変えるための型が入ったモジュールです。
- [cosmetic_category](cosmetic_category/README.md)（class） — 見た目のアイテムを着ける場所の種類です。1つの場所に着けられるのは1つだけで、新しく着けると前の物と入れ替わります。
- [cosmetic_style](cosmetic_style/README.md)（class） — 同じアウトフィットを、遊ぶ島の種類に合わせて違う形で見せるための区分です。
- [cosmetic](cosmetic/README.md)（class、関数 4） — アウトフィットなど、キャラクターの見た目を変えるアイテム1つを表すクラスです。
- [cosmetic_loadout_component](cosmetic_loadout_component/README.md)（class、関数 2） — キャラクターが今着けている見た目のアイテムを持っているcomponentです。
- `cosmetic_component`（class） — entity が cosmetic であることを示す。cosmetic_prefab では、cosmetic の見せ方を担う icon_component と description_component と組み合わせる。
- [cosmetic_prefab](cosmetic_prefab/README.md)（class） — 見た目のアイテムの中身になるprefabです。

## `/UnrealEngine.com/Characters/Cosmetics/Outfits`
- [モジュール直下](Outfits/README.md)（関数 0、値 1） — アウトフィットを着ける場所`OutfitCosmeticCategory`が入ったモジュールです。

## `/UnrealEngine.com/Abilities`
- [ability_context](ability_context/README.md)（class） — 能力を1回使うときの「誰が、誰と、誰に」をまとめて渡すデータです。
- [ability_effect](ability_effect/README.md)（class） — 能力を1回使うたびに作られる、効果のentityです。
- [ability](ability/README.md)（class、関数 5） — 「発動できるか」「何を渡すか」「どんな効果を出すか」をまとめた、能力の設計図になる型です。
- `cancel_reason`（class） — エフェクトが終了した理由を示す軽量なタグ（抽象クラス）。
- [ability_effect_component](ability_effect_component/README.md)（class、関数 5） — 効果のentityに付いて、始まり・終わり・取り消しを受け持つcomponentです。

## `/UnrealEngine.com/Temporary`
- [モジュール直下](Temporary/README.md)（関数 1、値 0） — 配列を並べ替える`SortBy`が入ったモジュールです。

## `/UnrealEngine.com/Temporary/SpatialMath`
- [モジュール直下](SpatialMath/README.md)（関数 33、値 2） — X・Y・Zの軸で計算する、古い方のSpatialMathです。
- [rotation](rotation/README.md)（struct、関数 20） — 向きや回転を表す、古い方の型です。古いコードを読むときと、`/Verse.org/SpatialMath`のrotationへ書き直すときに使うページです。
- [transform](transform/README.md)（struct） — 位置・向き・大きさをまとめた、古い方の型です。
- [vector3](vector3/README.md)（struct、関数 7） — 位置や方向を、X（前）・Y（右）・Z（上）で表す古い方の型です。

## `/UnrealEngine.com/Temporary/UI`
- [モジュール直下](UI/README.md)（関数 17、値 0） — Verseで画面を組み立てるためのモジュールです。
- [vector2](vector2/README.md)（struct、関数 5） — `X`と`Y`の2つの小数を持つ値。ほとんどの場合、UIの位置・大きさ・そろえる点を書くために使います。
- [vector2i](vector2i/README.md)（struct） — `X`と`Y`が整数の、2次元の組です。マス目の座標のように、半端な値があっては困るものに使います。
- [player_ui](player_ui/README.md)（class、関数 3） — プレイヤー1人の画面です。Verseで組み立てたUIは、ここに`AddWidget`して初めて見えます。
- [widget](widget/README.md)（class、関数 6） — 画面に出す部品すべての元になる型です。文字もボタンも並べる入れ物も、見せる・隠す、押せる・押せないの切り替えは、ここの関数で行います。
- [player_ui_slot](player_ui_slot/README.md)（struct） — ウィジェットを画面へ出すときの設定です。ほかの画面との前後と、出している間の入力をウィジェットが受けるかどうかを決めます。
- [ui_input_mode](ui_input_mode/README.md)（enum） — 画面に出したウィジェットが、プレイヤーの入力を受けるかどうかを選ぶ値です。
- [widget_message](widget_message/README.md)（struct） — UIのイベントが渡してくる値です。操作した人（`Player`）と、操作された部品（`Source`）が入っています。
- [widget_visibility](widget_visibility/README.md)（enum） — 部品を見せるか、場所だけ残して隠すか、場所ごと詰めて隠すかを選ぶ値です。
- [orientation](orientation/README.md)（enum） — stack_boxの中身を、横（`Horizontal`、左から右）と縦（`Vertical`、上から下）のどちらに並べるかを選ぶ値です。
- [horizontal_alignment](horizontal_alignment/README.md)（enum） — もらった場所の中で、ウィジェットを左・中央・右のどこに置くか、幅いっぱいに広げるかを選ぶ値です。
- [vertical_alignment](vertical_alignment/README.md)（enum） — もらった場所の中で、ウィジェットを上・中央・下のどこに置くか、高さいっぱいに広げるかを選ぶ値です。
- [anchors](anchors/README.md)（struct） — `canvas`の中で、ウィジェットの基準を画面のどこに置くかを、0〜1の割合で決める値です。
- [margin](margin/README.md)（struct） — 左・上・右・下の4つの長さをまとめた値です。
- [button](button/README.md)（class、関数 4） — 中に好きな部品を1つ入れて、どこを押しても反応するボタンにします。
- [button_slot](button_slot/README.md)（struct） — buttonの中身と、その置き方をまとめた値です。
- [canvas](canvas/README.md)（class、関数 2） — 部品を画面の好きな位置に置ける入れ物です。右上に得点、中央に警告、のように、HUDの位置はこの型で決めます。
- [canvas_slot](canvas_slot/README.md)（struct） — canvasの中で、ウィジェットを画面のどこに、どの大きさで置くかを決める設定です。
- [color_block](color_block/README.md)（class、関数 6） — 一色で塗った四角を出す部品です。文字の背景、画面を暗くする幕、枠線、体力やチャージのゲージに使います。
- [image_tiling](image_tiling/README.md)（enum） — 画像を枠に合わせて引き伸ばすか、同じ模様として並べるかの指定です。
- [texture_block](texture_block/README.md)（class、関数 8） — テクスチャ（画像）を画面に出す部品です。アイコン、地図、絵のカードに使います。
- [material_block](material_block/README.md)（class、関数 6） — マテリアルを画面に出す部品です。円形のゲージや光る枠のように、画像1枚では作れない見た目に使います。
- [overlay](overlay/README.md)（class、関数 2） — 部品を同じ場所に重ねる入れ物です。文字に背景を付ける、ゲージの上に数字を載せる、枠を付ける、といった組み立てに使います。
- [overlay_slot](overlay_slot/README.md)（struct） — overlayに重ねる1枚分の設定です。下地を敷いて、その上に文字を置くときの余白とそろえ方を決めます。
- [stack_box](stack_box/README.md)（class、関数 2） — 部品を縦か横に一列に並べる入れ物です。メニューのボタン、得点表の行、名前と値段の組など、並べ物はこれで作ります。
- [stack_box_slot](stack_box_slot/README.md)（struct） — stack_boxに並べる1つ分の設定です。
- [text_justification](text_justification/README.md)（enum） — 複数行の文字の、行の揃え方を選ぶ値です。`text_block`の`DefaultJustification`か`SetJustification`に渡します。
- [text_overflow_policy](text_overflow_policy/README.md)（enum） — 文字が枠に入りきらないときに、はみ出した分を切るか、「…」にするかの指定です。
- [text_wrapping_policy](text_wrapping_policy/README.md)（enum） — 文字を折り返すときに、どこで行を分けてよいかの指定です。
- [text_base](text_base/README.md)（class、関数 12） — text_blockの元になる型で、文字・色・大きさ・折り返しの設定がここにまとまっています。

## `/UnrealEngine.com/Temporary/Curves`
- [editable_curve](editable_curve/README.md)（class、関数 1） — 時間に合わせて変わる数を、エディタのグラフで決められる型です。

## `/UnrealEngine.com/Temporary/Diagnostics`
- [debug_draw_duration_policy](debug_draw_duration_policy/README.md)（enum） — debug_drawで描いた物を、いつまで残すかの指定です。
- `debug_draw_channel`（class） — デバッグ描画のチャンネルを定義するための基底クラス（抽象）。
- [debug_draw](debug_draw/README.md)（class、関数 13） — レベルの中に、線、球、箱、矢印、文字などを描く、開発用のクラスです。
- [log_level](log_level/README.md)（enum） — ログの重要度です。logの`Print`に`?Level := log_level.Warning`のように渡します。
- `log_channel`（class） — ログチャンネルを定義するための基底クラス（抽象）。ログへの出力時にチャンネルを指定する。
- [log](log/README.md)（class、関数 2） — チャンネル名と重要度を付けてログを出すためのクラスです。

## `/UnrealEngine.com/Assets`
- [モジュール直下](Assets/README.md)（関数 1、値 0） — パーティクルのエフェクトを、好きな場所に出す関数が入ったモジュールです。
