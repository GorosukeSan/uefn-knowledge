# Verse から呼ぶ API の挙動のハマりどころ

> 要約: コンパイルは通るのに思った通りに動かない、キーを離しても反応する、処理が返ってこない、といったAPIの落とし穴を呼ぶ側の目線で紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」。「確認したこと」に無い項目は実機で見た結果。v44.00 の内容は digest とリリースノートの記載）

## 型だけでは分からないこと

ここに並べたのは、digestの型情報を読んでも分からないものばかりです。機能そのものの作り方ではなく、Verseから呼ぶときに気を付けることだけをまとめています。気になる所から読んで大丈夫です。

## ハマりどころと対処

### 1. 1つのイベントが2種類の状態で発火する

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }

# しゃがんだ瞬間だけ数える（立ち上がりでも同じイベントが来る）
crouch_counter<public> := class:
    var CrouchCount<private>:int = 0

    # キャラクターを受け取った側（スポーン時の処理など）が呼ぶ。戻り値は購読をやめるときに Cancel する
    Watch<public>(Character:fort_character):cancelable =
        Character.CrouchedEvent().Subscribe(OnCrouchChanged)

    # Payload は (キャラクター, しゃがんだら true / 立ったら false)
    OnCrouchChanged(Payload:tuple(fort_character, logic)):void =
        if (Payload(1)?):
            set CrouchCount += 1
```

`fort_character.CrouchedEvent()`は、しゃがんだときと立ち上がったときの両方で呼び出されます。そのまま数えると、1回しゃがんだだけで2回になってしまいます。tupleの2つ目がlogicなので、`if (Payload(1)?)`でしゃがんだときだけに絞ってあげましょう。

入力の`TriggerActivationEvent`も同じで、キーを離したときにも届きます。押した瞬間だけ欲しい場合は、`BeginDetectEvent.Await()`を使ってください。実際に、ダイアログを閉じた直後に下の画面まで閉じてしまう二重処理が起きたことがあります。原因はまだ分かっていません（詳しくは[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の2）。

### 2. `play_animation_controller.Play`の`PlayCount := -1.0`はError

「-1で無限ループ」のつもりで渡すと、再生直後に`play_animation_state.Error`になり、何も再生されません。1000のような大きい有限値を`@editable`にして渡してあげましょう。

ポーズを止めておきたいときは、PlayRateを0.001くらいまで小さくして1回再生すると、長く保てます。ブレンドを指定してErrorになる場合に備えて、ブレンドなしでやり直す処理も用意しておいてください。

### 3. 物理系の単位と前提

SetLinearVelocityは、物理が無効だと何もしません。また、単位はm/秒です。cm/秒のつもりの値を渡すと飛ばないので、気を付けてください。

### 4. 永久に返らない / なかなか返らないsuspends API

GetPurchasedEntitlementsに基底の`entitlement`型を渡すと、いつまで待っても返ってきません。具象型を渡してください。

BuyOfferは、購入画面が閉じるまで返りません。ハンドラからはspawnして呼び、同じプレイヤーの処理中は次を受け付けないようにします。

entitlement系のAPI（Buy / Grant / Consume / GetPurchased）はすべてsuspendsです。V-Bucksの購入が成立するのは公開アイランドだけで、編集セッションでは画面の流れを確認するところまでです。

### 5. 内部（internal）で見えない値

ショップ画面に値段を出したくなりますが、offerから価格を読む手段はありません。v43のdigestでは、`offer.Price`は`<epic_internal>`のprice_dimension型で、price_vbucksは`class<final><computes><internal>`です。

価格を取る関数は公開されていますが、`GetPriceVBucks(P:price_vbucks):float`に渡せるのは、自分で`MakePriceVBucks(金額)`した値だけです。そのため、offerに設定する値と同じ定数を自分で持っておいて、それを表示してあげましょう。price_vbucksには`<castable>`が無いので、price_dimensionからのキャストはできないと考えています。

### 6. デバイス参照フィールドの型

`@editable`にoption型のデバイス（`?xxx_device = false`）を置いてエディタで設定したら、クラッシュしたことがあります。既定値付き（`xxx_device = xxx_device{}`）では起きませんでしたが、原因ははっきりしていません。

ただ、既定値付きにすると、未設定でもダミーを呼び出して何も起きないだけになります。「設定し忘れています」というログを出せなくなるのが困るところです。v43.00のリリースノートには、オプション型の`@editable`にデバイスを入れるとクラッシュする不具合を直したと載っています。option型を避ける理由は、もう無くなった可能性が高いですが、まだ確認していません。

### 7. 標準のパワーアップを無期限付与/解除する

`SetDuration(-1.0)`のあとにPickupすると、無期限で付与できます。外したいときは`SetDuration(0.1)`とPickupです。こちらは、HasEffectが成功している間だけ行います。

### 7b. `ai_session.Prompt`の応答structに`string`は置けない

`Persona.GetAISession().Prompt(message, response_type)`に渡すstructには、string型のフィールドを置けません。使えるのは数値・`message`・`logic`・enum・agentと、それらのstructや配列だけです。

文字で答えてほしい場合はmessage型にして、既定値には`<localizes>`の空messageを使います。結果は`GetSuccess[]`か`GetError[]`で受け取ります。使い方は[04_Gameplay_Platform/ConversationsAndPersonaNpc](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)の5にあります。

### 7b2. 振る舞いの無いNPCはVerseからcomponentを読めない

NPC定義（カスタムNPCタイプ）にVerseのnpc_behaviorを指定していないと、スポナーで出たNPCのagentからcomponentが一切取れません。`GetComponent[...]`もFindDescendantComponentsも全部失敗します。エラーは出ないので、無反応に見えてしまいます。

動かす必要がないNPCでも、OnBeginで`Sleep(Inf)`するだけの振る舞いを指定してあげましょう。詳しくは[04_Gameplay_Platform/NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)の6です。

### 7c. `health_component.GetHealthPool[tag]`でプールを選ぶ

`GetHealthPools()[0]`のように番号で取ると、別の機能が同じentityにプールを足していた場合に、違うプールが返ってきます。プールにタグを付けて、`GetHealthPool[pool_tag]`で取ってください。`<decides>`なので、無ければ失敗します。

v44.00で`/UnrealEngine.com/HealthPipeline`の`@experimental`は外れ、公開できるようになりました。同じ版で、次の点も変わっています。

- プールはDetailsやarchetypeで設定できません。`@editable`だった`health_component.HealthPools`は削除されたので、AddHealthPoolなどのコードで足します。配置済みのentityに保存されていた値は捨てられます。
- `health_adjustment_context.Contributors`は、Participantsに名前が変わりました。

リリースノートには、次の既知の制限も載っています（実機では未確認です）。wildlifeではAdd/RemoveHealthPoolが効かず、シールドも吸収しません。NPCテンプレート以外ではFortniteのhealthが効かず、一部の武器はentityに効きません。継続ダメージは、入ったときの1回だけです。

全体の使い方は[04_Gameplay_Platform/HealthPipeline](../04_Gameplay_Platform/HealthPipeline.md)にあります。

### 7d. `progress_objective`はProgress >= RequiredProgressで完了する

完了の条件は「以上」です。そのため、RequiredProgressが0だと、Activateした瞬間に完了してしまいます。`@editable`で持つ場合は、`@editable_number(int){MinValue := option{1}}`で下限を1にしてください。

Activateしていなくても、SetProgressでRequiredProgressに届けばCompleteになります。開始前の進捗を数えたくない場合は、呼ぶ側でStateを確認しましょう。

また、`objective.Complete`は何回呼んでも1回だけ、とはなりません。2回目もokが返り、OnCompleteがもう一度呼び出されます。Activateしていないobjectiveにも通るので、報酬を渡す処理は自分のフラグで1回に絞ってください。一方、2回目のActivateはerrが返ります。クエスト全体の設計は`../04_Gameplay_Platform`が参考になります。

### 8. digestで提供状況を確かめる

digestのAPIには、使えるようになる版を示す`@available {MinUploadedAtFNVersion := ...}`や、実験的機能の`@experimental`が付いていることがあります。`@available{MinUploadedAtFNVersion := 4300}`は、v43.00以降にアップロードしたプロジェクトだけに見えるという意味です。古い島では、その名前は無いものとして扱われます。

警告2304は、リリースノート（v44.00）では「実験的機能を使うとプロジェクトを公開できない」とされています。ところが、v43.00ではビルドしても2304は出ませんでした。timer / `health_adjustment_modifier_stack` / camera_lensはどれも`@experimental`ですが、使ったコードのBuildAllは警告0件で、編集セッションでも動きました。

つまり、警告が0件でもexperimentalを使っていないとは限りません。公開する島では、digestで`@experimental`を確かめて、代わりになる非experimentalの方法を用意してください。公開時にどう扱われるかは、まだ確認していません。

v44.00の時点で`@experimental`なのは、例えば次のようなものです。編集セッションでは動きます。

- `/Verse.org/Verse`のtimer / playable（[TimerAndPlayable](TimerAndPlayable.md)）
- classifiable_subset、`/Verse.org/Navigation`、MakeEntityHandle
- Scene Graph Input（`player_input.Subscribe` / AddMapping、input_event）
- `fort_field_of_view_camera_modifier`、LootPools、guard_template

逆に、v44.00で`@experimental`が外れて、公開できるとされたものもあります。実際に公開を通したかは確認していません。

- Scene Graphカメラ一式（camera_component、perspective / orthographic / physical、director、`camera_modifier(_stack)`、blend、`/Fortnite.com/SceneGraphCameras`の`fort_*_camera_modifier`）
- HealthPipeline一式、modifier / modifier_stack
- fort_locomotion / crouch / jump / glide / skydive / swim / `down_but_not_out_component`

もう1つ、使えるかどうかは`<public>`だけでは決まらず、`<epic_internal>`も見る必要があります。関数やフィールドに付いていれば、digestに見えていても自分のコードからは使えません。例えば`task.Cancel`は3593になります。

型の側に`<epic_internal>`が付いているclockのようなものは、自作クラスで実装したり`x{}`で生成したりしない前提で書いてください。こちらは確認していません。

ちなみに、WebAPIでclient_idを継承したクラスは、バックエンド側の設定キーになる秘密の扱いです。digestのコメントでも警告されているので、publicにはしないでください。

### 9. UIイベント名は大文字小文字だけ違う別ウィジェットがあると届かなくなる

OKボタンを押しても反応がなく、時間切れで閉じるようになったことがあります。原因は、別画面のウィジェットに、綴りの大文字小文字だけが違うOkEventを足したことでした。名前を改めると直りました。

というのも、UEの名前（FName）は大文字小文字を区別せず、先に登録された綴りに揃います。そのため、Verse側のイベント名と画面側の呼び先が合わなくなったと考えられます。ビルドもエディタも通ってしまうのがやっかいです。

「押してもVerseに届かない」ときは、クリックを奪っている画像を疑う前に、digest全体のイベント名を大文字小文字を無視して重複検索してみましょう。UIのイベント名は、大文字小文字の違いだけにならないように、プロジェクト全体で一意にしてください。

### 10. `creative_prop`は触る前に`IsValid[]`を確かめる

`creative_object.GetTransform`の説明には、破棄や破壊がされた可能性があるなら先に`IsValid`を確かめる、しないと実行時エラーになる、と書かれています。

壊れる可能性があるpropや、`Dispose()`する可能性があるpropは、SleepやAwaitで待った後や、配列から取り出すたびに`if (Prop.IsValid[]):`で包んであげましょう。古い版では、スポーンしたpropの`IsValid[]`が常に成功するという報告もありました。今の版でどうかは分かっていません。

### 11. `GetPlayspace()`はcreative_deviceの外でも呼べる

宣言は`(CreativeObject:creative_object_interface).GetPlayspace()<transacts>`です。そのため、npc_behaviorや普通のクラスの中でも、持っているデバイスやpropを使って`MyDevice.GetPlayspace()`と呼べます。entityから取る場合は、`GetPlayspaceForEntity[]`を使ってください。実機ではまだ確認していません。

## 確認したこと
- 印の無い項目は、実機で見た結果です。
- 節1: TriggerActivationEventが離したときにも届く現象と、その対処は実機で確認しています。原因は未決着です。
- 節5: price_dimensionからprice_vbucksへキャストできないことは未検証です（`<castable>`が無いことからの推測）。
- 節6: option型とクラッシュの関係は未検証です。v43.00の修正はリリースノートの記載で、v43以降で挙動が変わったかも未検証です。
- 確認済み（v43.00）: 節7bの使える型（APIリファレンス）、節7b2、節7dの動き。
- 節7c: experimentalが外れたことと名前の変更はdigest（v44.00）とリリースノート（v44.00）の記載です。既知の制限は実機では未確認です。
- 確認済み（v43.00）: 節8の、experimentalのコードが警告0件でビルドでき、編集セッションで動くこと。公開時の扱いは未検証です。
- ビルドで確認（v43.00）: 節8の`task.Cancel`が3593になること。`<epic_internal>`が付いた型の扱いは未検証です。
- 片側だけ確認: 節9。名前が揃う仕組みは推定です。
- 節10: digest（v44.00）の宣言によるものです。古い版の`IsValid[]`の報告が今も当てはまるかは未検証です。
- 節11: digestの宣言によるもので、実機では未検証です。

## 関連
- [TimerAndPlayable.md](TimerAndPlayable.md)
- [../03_UI_Presentation/MenuInputMapping.md](../03_UI_Presentation/MenuInputMapping.md)
- [../04_Gameplay_Platform/ConversationsAndPersonaNpc.md](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
- [../04_Gameplay_Platform/NpcSpawnerDevices.md](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [../04_Gameplay_Platform/HealthPipeline.md](../04_Gameplay_Platform/HealthPipeline.md)
