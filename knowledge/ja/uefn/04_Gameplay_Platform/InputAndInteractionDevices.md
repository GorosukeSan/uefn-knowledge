# 入力・インタラクトのデバイスと component

> 要約: 「Eキー」の案内と実際に効くキーがずれる、Moveの左右が逆、共有のMappingを外したら他の入力が止まった、というときのための入力とインタラクトのまとめです。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.10 以降に見たものは版を書いた。節ごとの内訳は「確認したこと」）

## 先に知っておきたいこと

v43.00の時点では、`interactable_component`の基底にも標準デバイスにも、「範囲に入った」「プロンプトが出た」というイベントはありません。`basic_interactable_component`は対象を見ている必要があります。また、同じentityにインタラクトcomponentは2つ付けられません。

入力アクションが届くのは、それを含むInputMappingが有効な間だけです。ActionWidgetのアイコンも、Mappingが有効なときだけ出ます。そして、共有のMappingを外すと、他の機能の入力まで止まってしまいます。

## 入力とインタラクトの作り方

### 1. 区間限定のキー入力はInput Trigger Device

例えば、Creative Input Action = Custom (Interact)、Require Registered、Show On HUD = falseにします。区間の開始で対象をRegisterして、`PressedEvent`で受けます。

Consume Input = trueにすると、区間中はそのキーが他へ届きません。同じキーを使う他の機能と区間が重ならないかを確認してください。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 区間に入っている人だけ、キー入力を受け付ける
section_input_device := class(creative_device):
    @editable
    EnterTrigger:trigger_device = trigger_device{}

    @editable
    ExitTrigger:trigger_device = trigger_device{}

    # Require Registered をオンにした入力トリガー
    @editable
    Input:input_trigger_device = input_trigger_device{}

    OnBegin<override>()<suspends>:void =
        EnterSubscription := EnterTrigger.TriggeredEvent.Subscribe(OnEnter)
        ExitSubscription := ExitTrigger.TriggeredEvent.Subscribe(OnExit)
        KeySubscription := Input.PressedEvent.Subscribe(OnKeyPressed)
        defer:
            EnterSubscription.Cancel()
            ExitSubscription.Cancel()
            KeySubscription.Cancel()
        Sleep(Inf)

    OnEnter(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Input.Register(Agent)

    OnExit(MaybeAgent:?agent):void =
        if (Agent := MaybeAgent?):
            Input.Unregister(Agent)

    OnKeyPressed(Agent:agent):void =
        Print("区間の中でキーが押された")
```

節1の形を装置1つにまとめた例です。区間に入った人を`Register`し、出た人を`Unregister`します。区間の中で倒されて別の場所に復帰した人は、出口のトリガーを通らないので登録が残ります。その場合は、復帰のときにも`Unregister`してください。`Consume Input`などの設定は、入力トリガー側で決めます。

### 2. VerseのInputMappingは「付けた機能が外す」、共有Mappingは外さない

`GetPlayerInput[Player]`に`AddInputMapping`して、`GetInputEvents(Action)`のイベントを受けます。1回押して1回の処理をしたい場合は、`BeginDetectEvent`を使います。`TriggerActivationEvent`は離したときにも届くことがあるためです（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の2）。

機能専用のMappingは、その機能の終了時に`RemoveInputMapping`します。武器や移動など、他の機能も使うMappingは外さないでください。複数の機能が同じMappingを使う場合は、プレイヤーごとの利用数を数えて、0になったときだけ外します。

入力の受け取りと処理は分けておきます。押されたことを全体イベントとして送り、別の機能が受ける形です。

メニュー用の`MenuNavigationMapping`は、参照カウントで管理して、使う画面が無くなったら外すのが基本です（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の1・5）。付けっぱなしにすると、Esc・EなどをUIの操作として奪い続けてしまいます。

途中参加者でメニューが押せない疑いもあります（要確認）。0から1のときだけ付ける作りだと、一度付け損ねると二度と付きません。対策として`RemoveInputMapping`を使わずAddだけにした例がありますが、実機では確かめていません。外さない版でEscメニューが出なくなったという別の記録もあるので、既定にはしません。付け損ねは、キャラクターの出現などをきっかけに付け直して補いましょう（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の5）。

### 3. インタラクトの「近くにいる」は範囲Volumeで作る

対象の外形に、左右3m・上下1m程度を足した範囲Volumeを置きます。入っている間は、状態ID（例えば他の機能のキー禁止）を付けます（[PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)）。

「範囲内ならどこからでも押せる」を作りたい場合は、`basic_interactable_component`の代わりに入力トリガーを使います。

### 4. インタラクトからの反応はSendDownで子孫へ

`basic_interactable_component`と同じentityにスイッチcomponentを付けます。`SucceededEvent`でトグルして、`switch_changed_event{On}`をSendDownします。ライト・有効化・アニメなどの反応側は、子entityに付けるだけでつながります。スイッチは参照を持ちません。

購入ロック付きのインタラクトを作る場合は、`interactable_component`を継承します。未購入の人には`BuyOffer`、購入した人には子孫のアクションcomponentを実行します。`InteractMessage`をoverrideすれば、プロンプト文を購入状態で切り替えられます（[EntitlementsAndOffers](EntitlementsAndOffers.md)）。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

switch_changed_event := class(scene_event):
    On:logic

# インタラクトされるたびに切り替えて、子孫へ知らせる
interact_switch_component<public> := class<final_super>(component):
    var On:logic = false
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Interactable := Entity.GetComponent[basic_interactable_component]):
            set Subscriptions = array{Interactable.SucceededEvent.Subscribe(OnSucceeded)}

    OnEndSimulation<override>():void =
        (super:)OnEndSimulation()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnSucceeded(Agent:agent):void =
        if (On?):
            set On = false
        else:
            set On = true
        Entity.SendDown(switch_changed_event{On := On})

# 子 entity に付ける反応側。ライトを点けたり消したりする
switch_light_component<public> := class<final_super>(component):
    # スイッチの初期値（オフ）に合わせる
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Light := Entity.GetComponent[light_component]):
            Light.Disable()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Changed := switch_changed_event[SceneEvent]
            Light := Entity.GetComponent[light_component]
        then:
            if (Changed.On?):
                Light.Enable()
            else:
                Light.Disable()
        false
```

スイッチは`SucceededEvent`を受けて、子孫へ`SendDown`するだけです。反応させたい物は、子entityに受け側のcomponentとライトを付ければつながります。購読はcomponentの終了で解除しています。

### 5. デバイスイベントを @editableで選べるようにする

`device_event_base := class<abstract>`に`ActivatedEvent()<suspends>:?agent`を定義します。「Volumeに入った」「Volumeを出た」「トリガー発火」は、サブクラスで実装します。

`@editable Trigger:device_event_base = volume_enter_event{}`と書いておくと、どのデバイスのどのイベントで発火するかをエディタで選べます。

### 6. デバイスUI・ミニチャレンジでの結果判定

`skilled_interaction_device`は、Perfect / Good・Bad / Failed / Canceledの各イベントをraceで待ち、Instigatorが本人のモノだけ採用します。移動デバイスや効果音は、`defer`で必ず止めてください。

`popup_dialog_device.RespondingButtonEvent`は、`(agent, index)`のindexで選択を判定します。`tracker_device`を切り替えるときは、`Remove`の後に`Sleep(0.0)`してから`Assign`すると、多重表示を防げます。

### 7. Move（2軸）の値の向きは実際にPrintして確かめる

input_actionのMoveの値は、前がForward成分 = +1で、**右がLeft成分 = +1**でした。名前と逆なので、画面の左右に合わせる場合はLeftの符号を反転してください。

ちなみに、スタシス中でもMove / Jump / Crouchのイベントは届きます。入力を受け取るUIを出している間は届きません（[TeleportAndStasis](TeleportAndStasis.md)の5）。

### 8. 標準のインタラクト表示（モバイルのインタラクトボタン）は、見ているインタラクタブルがあるときだけ出る

この節は設計の確認までで、届く距離は未検証です。「Volumeの中ならどこを向いていてもEで始める」独自の入力は、スマホでは始められませんでした。インタラクトのタッチボタンが、インタラクトできるモノを見ているときにしか出ないためです。

標準の表示を出すには、`basic_interactable_component`派生の見えない箱（立方体メッシュ）を実行時に作り、`SetPresentableToPlayers`で見せる相手を絞ります。レベルに置いたentityには効きません。

箱が大きいと、カメラが箱の中に入って表示が出ません。そのため、一回りずつ大きい箱を重ねます（層の数と刻みを持たせます）。

後に方針を変えて、この仕組みは撤去しました。スマホは丸い参加ボタン + 領域のキーで開始する方式にしています。届く距離は公開資料に無く、測れていないので、標準表示を使う場合は実機で確かめてください。

### 9. 「Eキー」の受け方が2系統あり、案内の絵と実際に効くキーがずれる

ActionWidgetの絵は`IA_Interact`ですが、入力トリガーデバイスの「クリエイティブ入力 カスタム6（インタラクト）」は別のアクションです。そのため、ユーザーのキー設定によっては標準のキーと違うことがあります。入力トリガーの「標準アクション」で選べるのは射撃・照準・しゃがむ・ダッシュ・ジャンプだけで、インタラクトはありません。

Verseの`(/Fortnite.com/Input:)Character`には、Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Moveがあります。Interact・InteractMapping・Moveは`@experimental`が外れています。カスタム6を`Character.Interact`の購読に置き換えると、案内の絵と一致します。

ただし、Enhanced Input版は入力の消費ができず、持ったアイテムの使用や照準も同時に出ます。カスタム1・2のように消費が要る所は、置き換えないでください。

何かを開くキー入力が、`IA_Reload`のようなMCPから書き換えられない入力一覧に依存していることもあります。その場合は、Verseから右クリックの`IA_WeaponSecondary`などの別アクションに差し替えて、案内の絵もそろえます。右クリックが他の機能とぶつかる範囲では、開かない条件を付けましょう。

## やってしまいがちなこと

共有のMappingは、機能の終了時に外さないでください。ActionWidgetの`InputActions` / `DesignTimeKey`を上書きしてアイコンを出そうとすると、検証エラーになります（[SessionValidationErrors](SessionValidationErrors.md)）。

## v43での変更

まず、v43以降で変わった可能性がある内容です。まだ確認していません。`basic_interactable`の`OnStarted`は、長押しの「開始時」に呼ばれます。購入やトグルのような完了時の処理を`StartedEvent` / `OnStarted`に書いていた場合は、`SucceededEvent`へ移してください。Cooldown周りも修正されているので、回避策を入れていれば確認しましょう。

`interactable_component` / `basic_interactable_component`の次の3つの不具合は、v44.00で直っています（公式のリリースノート。実機では見ていません）。

- プロンプトの距離より遠くから使える
- ゲーム開始前に無効にすると、後で有効にならない
- メッシュがあるentityに実行時に足すと反応しない

v44.00より前の版で反応しないときは、この3つを先に疑ってください。

## 確認したこと
- 片側だけ確認（v43.10）: 7のMoveの値の向き。
- 片側だけ確認: 2の、Mappingを付けっぱなしにするとEsc・Eが奪われること。
- 片側だけ確認（設計の確認）: 8。届く距離は測れていないので未検証です。
- 片側だけ確認（コードとデバイス設定の突き合わせ）: 9。
- 要確認・未検証（v43.12）: 2の、途中参加者でメニューが押せない疑いと、Addだけにする対策。
- 未検証: v43での`OnStarted`とCooldownの変更。
- 公式のリリースノート（実機では見ていない）: v44.00で直った3件の不具合。

## 関連
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [TeleportAndStasis](TeleportAndStasis.md)
