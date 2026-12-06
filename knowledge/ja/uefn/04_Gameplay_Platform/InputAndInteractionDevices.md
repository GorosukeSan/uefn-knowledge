# 入力・インタラクトのデバイスと component

> 要約: キー入力の取り方（Input Trigger Device / InputMapping）、インタラクト対象の範囲判定、インタラクトからの反応の配線、デバイスイベントをエディタで選べるようにする抽象化。「E キー」の案内の絵と実際に効くキーのずれ、Move の値の向きもここ。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.10 以降に見たものは版を書いた。節ごとに印を付けた）

## 問題 / 背景
- v43.00 時点では、`interactable_component` 基底にも標準デバイスにも「範囲に入った」「プロンプトが出た」イベントは無い。`basic_interactable_component` は対象を見ている必要がある。同じ entity にインタラクト component は 2 つ付けられない。
- 入力アクションは、それを含む InputMapping が有効な間しか届かない。ActionWidget のアイコンも Mapping が有効なときだけ出る。
- 共有の Mapping を外すと他機能の入力が止まる。

## 解決策

### 1. 区間限定のキー入力は Input Trigger Device
- 例: Creative Input Action = Custom (Interact)、Require Registered、Show On HUD = false。区間開始で対象を Register し、`PressedEvent` で受ける。
- Consume Input = true だと区間中そのキーが他へ届かない。同じキーを使う他機能と区間が重ならないか確認する。

### 2. Verse の InputMapping は「付けた機能が外す」、共有 Mapping は外さない
- `GetPlayerInput[Player]` に `AddInputMapping`、`GetInputEvents(Action)` のイベントを受ける。1 回押して 1 回の処理は `BeginDetectEvent`（`TriggerActivationEvent` は離したときにも届くことがある → [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 2）。
- 機能専用の Mapping はその機能の終了時に `RemoveInputMapping`。武器・移動など他機能も使う Mapping は外さない。
- 複数機能が同じ Mapping を使うなら、プレイヤーごとの利用数を数え、0 になったときだけ外す。
- 入力の受け取りと処理を分け、押されたことを全体イベントとして送って別機能が受ける。
- メニュー用の Mapping（`MenuNavigationMapping`）は、使う画面が無くなったら外す参照カウントが既定（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 1・5）。付けっぱなしにすると Esc・E などを UI の操作として奪い続ける（片側だけ確認）。
- 要確認: 途中参加者でメニューが押せない疑い（0 → 1 のときだけ付ける作りで、一度付け損ねると二度と付かない）への対策として、`RemoveInputMapping` を使わず Add だけにした例がある（v43.12）。実機では確かめておらず、外さない版で Esc メニューが出なくなったという別の記録と食い違うため、既定にはしない。付け損ねはキャラクター出現などのきっかけで付け直す形で補う（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 5）。

### 3. インタラクトの「近くにいる」は範囲 Volume で作る
- 対象の外形＋左右 3m・上下 1m 程度の範囲 Volume を置き、入っている間は状態 ID（例: 他機能のキー禁止）を付与する（[PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)）。
- 「範囲内どこからでも押せる」は `basic_interactable_component` ではなく入力トリガーで代替する。

### 4. インタラクトからの反応は SendDown で子孫へ
- `basic_interactable_component` と同じ entity にスイッチ component を付け、`SucceededEvent` でトグルし、`switch_changed_event{On}` を SendDown。ライト・有効化・アニメなどの反応側は子 entity に付けるだけでつながる（スイッチは参照を持たない）。
- 購入ロック付きインタラクト: `interactable_component` を継承し、未購入者には `BuyOffer`、購入者には子孫のアクション component を実行。`InteractMessage` の override でプロンプト文を購入状態で切り替える（[EntitlementsAndOffers](EntitlementsAndOffers.md)）。

### 5. デバイスイベントを @editable で選べるようにする
- `device_event_base := class<abstract>` に `ActivatedEvent()<suspends>:?agent` を定義し、「Volume に入った」「Volume を出た」「トリガー発火」をサブクラスで実装。`@editable Trigger:device_event_base = volume_enter_event{}` と書くと、どのデバイスのどのイベントで発火するかをエディタで選べる。

### 6. デバイス UI・ミニチャレンジでの結果判定
- `skilled_interaction_device` は Perfect / Good・Bad / Failed / Canceled の各イベントを race で待ち、Instigator が本人のものだけ採用する。移動デバイスや効果音は `defer` で必ず止める。
- `popup_dialog_device.RespondingButtonEvent` の `(agent, index)` の index で選択を判定する。`tracker_device` を切り替えるときは `Remove` の後 `Sleep(0.0)` してから `Assign`（多重表示の防止）。

### 7. Move（2 軸）の値の向きは実際に Print して確かめる（片側だけ確認（v43.10））
- input_action の Move の値は、前が Forward 成分 = +1、**右が Left 成分 = +1**（名前と逆）だった。画面の左右に合わせるなら Left の符号を反転する。
- スタシス中でも Move / Jump / Crouch のイベントは届く。入力を受け取る UI を出している間は届かない（[TeleportAndStasis](TeleportAndStasis.md) の 5）。

### 8. 標準のインタラクト表示（モバイルのインタラクトボタン）は、見ているインタラクタブルがあるときだけ出る
片側だけ確認（設計の確認）。届く距離は測れていないので未検証。
- 「Volume の中ならどこを向いていても E で始める」独自の入力は、スマホではインタラクトのタッチボタンが「インタラクトできる物を見ているとき」にしか出ないため、始められなかった。標準の表示を出すには、`basic_interactable_component` 派生の見えない箱（立方体メッシュ）を実行時に作り、`SetPresentableToPlayers` で見せる相手を絞る（レベルに置いた entity には効かない）。
- 箱が大きいとカメラが箱の中に入って表示が出ないので、一回りずつ大きい箱を重ねる（層の数と刻みを持たせる）。
- 後に方針を変えて撤去した（スマホは丸い参加ボタン + 領域のキーで開始する方式へ）。標準表示を使うかは、届く距離が公開資料に無いので、必要なら実機で測る。

### 9. 「E キー」の受け方が 2 系統あり、案内の絵と実際に効くキーがずれる（片側だけ確認（コードとデバイス設定の突き合わせ））
- ActionWidget の絵は `IA_Interact` だが、入力トリガーデバイスの「クリエイティブ入力 カスタム 6（インタラクト）」は別のアクションで、ユーザーのキー設定で標準のキーと違うことがある（デバイスの説明にも注記）。入力トリガーの「標準アクション」で選べるのは射撃・照準・しゃがむ・ダッシュ・ジャンプだけで、インタラクトは無い。
- Verse の `(/Fortnite.com/Input:)Character` にある入力は Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Move（v43.x の digest。Interact・InteractMapping・Move は `@experimental` が外れている）。カスタム 6 を `Character.Interact` の購読に置き換えると、案内の絵と一致する。
- ただし Enhanced Input 版は「入力の消費」ができず、持ったアイテムの使用・照準も同時に出る。消費が要る箇所（カスタム 1・2 のように）は置き換えない。
- キーを開く入力が、MCP から書き換えられない入力一覧（`IA_Reload` など）に依存しているときは、その入力を Verse から別のアクション（右クリックの `IA_WeaponSecondary` など）に差し替える形にし、案内の絵も同じアクションにそろえる。右クリックが他機能とぶつかる範囲では開かない条件を付ける。

## アンチパターン
- 共有 Mapping を機能終了時に外す。
- ActionWidget の `InputActions` / `DesignTimeKey` を上書きしてアイコンを出そうとする（検証エラーになる。[SessionValidationErrors](SessionValidationErrors.md)）。

## v43 での変更
- 未検証（v43 以降で変わった可能性）: `basic_interactable` の `OnStarted` が長押しの「開始時」に呼ばれるようになった。`StartedEvent` / `OnStarted` を完了時の処理（購入・トグル）に使っていたら `SucceededEvent` へ移す。Cooldown 周りも修正されているので、回避策を入れていれば確認する。

## 関連
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [EntitlementsAndOffers](EntitlementsAndOffers.md)
- [TeleportAndStasis](TeleportAndStasis.md)
