# Verse から呼ぶ API の挙動のハマりどころ

> 要約: 型やシグネチャからは読めない API の挙動（同じイベントが押下と解放で両方来る、無限指定が Error になる、単位が m/秒、永久に返らない呼び出し、AI 応答 struct の型制限、進捗 0 で即完了）の一覧。Verse から呼ぶ側の注意点だけを書く（機能そのものの設計は他カテゴリ）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（項目ごとの印に従う。印の無い項目は実機で見た結果。v44.00 の内容は digest とリリースノートの記載）

## 問題 / 背景
digest の型情報だけでは分からず、実機で初めて気づいたもの。

## 解決策

### 1. 1つのイベントが2種類の状態で発火する
- 入力の `TriggerActivationEvent` はキーを離したときにも届く。押した瞬間だけ欲しいなら `BeginDetectEvent.Await()` を使う（ダイアログを閉じた直後に下の画面まで閉じる二重処理が起きた）。現象と対処は実機で確認済み、原因は未決着（詳細は [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md) の 2）。
- `fort_character.CrouchedEvent()` はしゃがみ・立ち上がりの両方で発火する。tuple の2要素目（logic）で区別する: `if (Payload(1)?)`。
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
（型チェック済み・v44.00）

### 2. `play_animation_controller.Play` の `PlayCount := -1.0` は Error
無限ループ指定は再生直後に `play_animation_state.Error` になり何も再生されない。1000 など大きい有限値を渡す（`@editable` にしておく）。静止ポーズは `PlayRate` を極小（0.001）にして1回再生すると長時間保持できる。ブレンド指定で Error になる場合に備え、ブレンドなしで再試行するフォールバックを用意する。

### 3. 物理系の単位と前提
`SetLinearVelocity` は物理が無効なら何もしない。単位は m/秒（cm/秒の値を渡すと飛ばない）。

### 4. 永久に返らない / なかなか返らない suspends API
- `GetPurchasedEntitlements` に基底 `entitlement` 型を渡すと永久に返らない。具象型を渡す。
- `BuyOffer` は購入画面が閉じるまで返らない。ハンドラから spawn し、同じプレイヤーの処理中は受け付けない。
- entitlement 系 API（Buy / Grant / Consume / GetPurchased）はすべて suspends。
- V-Bucks 購入は公開アイランドでのみ成立し、編集セッションでは画面フロー確認のみ。

### 5. 内部（internal）で見えない値
offer の価格を読んで画面に出す手段が無い。v43 の digest では `offer.Price` は `price_dimension`（`<epic_internal>`）型で、`price_vbucks` は `class<final><computes><internal>`（`<castable>` 無し）。`GetPriceVBucks(P:price_vbucks):float` は公開されているが、渡せるのは自分で `MakePriceVBucks(金額)` した値だけ。表示する金額は、offer に設定する値と同じ定数を自分で持って出す。`price_dimension` から `price_vbucks` へキャストできないことは未検証（`<castable>` が無いことからの推測）。

### 6. デバイス参照フィールドの型
`@editable` に option 型のデバイス（`?xxx_device = false`）を置いてエディタで設定するとクラッシュした例がある。既定値付き（`xxx_device = xxx_device{}`）では起きなかったが、原因の確証は無い（未検証）。既定値付きは未設定でもダミーに呼び出して何も起きないため、「未設定」のログを出せなくなる。
未検証（v43 以降で変わった可能性）: v43.00 のリリースノートに「オプション型の `@editable` にデバイスを入れるとクラッシュする」不具合の修正が載っている。option 型を避ける理由は無くなった可能性が高い。

### 7. 標準のパワーアップを無期限付与/解除する
`SetDuration(-1.0)` + `Pickup` で無期限付与、解除は `SetDuration(0.1)` + `Pickup`（`HasEffect` 中のみ）。

### 7b. `ai_session.Prompt` の応答 struct に `string` は置けない
`Persona.GetAISession().Prompt(message, response_type)` に渡す struct のフィールドは **数値・`message`・`logic`・enum・`agent` と、それらの struct / 配列だけ**（API リファレンス。確認済み（v43.00））。文字の答えは `message` 型にし、既定値は `<localizes>` の空 message を使う。結果は `GetSuccess[]` / `GetError[]`。使い方は [04_Gameplay_Platform/ConversationsAndPersonaNpc](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md) の 5。

### 7b2. 振る舞いの無い NPC は Verse から component を読めない
NPC 定義（カスタム NPC タイプ）に Verse の `npc_behavior` が指定されていないと、スポナーで出た NPC の `agent` に対する `GetComponent[...]` / `FindDescendantComponents` が全部失敗する（エラーは出ず、無反応に見える。確認済み（v43.00））。動きが要らない NPC にも `OnBegin` で `Sleep(Inf)` するだけの振る舞いを指定する。詳細は [04_Gameplay_Platform/NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md) の 6。

### 7c. `health_component.GetHealthPool[tag]` でプールを選ぶ
`GetHealthPools()[0]` は、別の機能が同じ entity に別のプールを足していると違うプールを返す。プールにタグを付けて `GetHealthPool[pool_tag]` で取る（`<decides>`。無ければ失敗）。v44.00 で `/UnrealEngine.com/HealthPipeline` の `@experimental` は外れ、公開できる（digest（v44.00）・リリースノート（v44.00））。
- プールは Details や archetype では設定できない。`health_component.HealthPools`（@editable）は v44.00 で削除され、`AddHealthPool` などのコードで足す。配置済み entity に保存されていたプール値は捨てられる（リリースノート（v44.00））。
- `health_adjustment_context.Contributors` は `Participants` に名前が変わった（digest（v44.00））。
- 既知の制限（リリースノート（v44.00）の記載。実機では未確認）: wildlife では Add/RemoveHealthPool が効かずシールドも吸収しない。NPC テンプレート以外では Fortnite の health が効かない。一部の武器が entity に効かない。継続ダメージは入ったとき 1 回だけ。
- ヘルスパイプライン全体の使い方は [04_Gameplay_Platform/HealthPipeline](../04_Gameplay_Platform/HealthPipeline.md)。

### 7d. `progress_objective` は Progress >= RequiredProgress で完了する
境界は「以上」。RequiredProgress が 0 だと Activate した瞬間に完了する。@editable で持つなら `@editable_number(int){MinValue := option{1}}` で下限 1 にする（確認済み（v43.00））。
- Activate していなくても、`SetProgress` で RequiredProgress に届けば Complete になる（確認済み（v43.00））。「開始前の進捗は数えない」なら、呼ぶ側で State を見る。
- `objective.Complete` は冪等でない。2 回目の Complete も ok を返し、`OnComplete` がもう一度呼ばれる。Activate していない objective にも Complete が通る（確認済み（v43.00））。報酬などの完了処理は、自分のフラグで 1 回に絞る。2 回目の `Activate` は err を返す。クエスト全体の設計は `../04_Gameplay_Platform` を参照。

### 8. digest で提供状況を確かめる（digest の宣言）
- digest の API には、提供開始の FN バージョンを示す `@available {MinUploadedAtFNVersion := ...}` や、実験的機能を示す `@experimental` が付いている。
  - `@available{MinUploadedAtFNVersion := 4300}` は「v43.00 以降にアップロードされたプロジェクトだけに見える」。古い島では同じ名前が無いものとして扱われる。
  - 警告 2304 は、リリースノート（v44.00）では「実験的機能を使うとプロジェクトを公開できない」とされる。ただし **v43.00 ではビルド時に 2304 は出なかった。公開時の扱いは未確認**（未検証）。`timer` / `health_adjustment_modifier_stack` / `camera_lens`（いずれも `@experimental`）を使ったコードの BuildAll は警告 0 件で、編集セッションでも動いた（確認済み（v43.00））。ビルドが警告 0 件でも、experimental を使っていないことにはならない。公開する島では digest で `@experimental` を確かめ、非 experimental の代替を用意する。
  - v44.00 の digest で `@experimental` なものの例: `/Verse.org/Verse` の `timer` / `playable`（→ [TimerAndPlayable](TimerAndPlayable.md)）、`classifiable_subset`、Scene Graph Input（`player_input.Subscribe` / `AddMapping`、`input_event`）、`/Verse.org/Navigation`、`MakeEntityHandle`、`fort_field_of_view_camera_modifier`、LootPools、`guard_template`。編集セッションでは動く。
  - v44.00 で `@experimental` が外れたもの（digest（v44.00）。リリースノートでは公開できるとしている）: Scene Graph カメラ一式（`camera_component`、perspective / orthographic / physical、director、`camera_modifier(_stack)`、blend、`/Fortnite.com/SceneGraphCameras` の `fort_*_camera_modifier`）、HealthPipeline 一式、`fort_locomotion` / `crouch` / `jump` / `glide` / `skydive` / `swim` / `down_but_not_out_component`、`modifier` / `modifier_stack`。実際に公開を通したかは未確認。
- 使えるかどうかは `<public>` だけでなく `<epic_internal>` でも決まる。
  - 関数・フィールドに `<epic_internal>` があれば、digest に見えていてもクリエイターのコードからは使えない（例: `task.Cancel` は 3593。ビルドで確認（v43.00））。
  - 型の側に `<epic_internal>` が付いている場合（例: `clock`）は、自作クラスでの実装や `x{}` での生成はしない前提で書く（未検証）。
- WebAPI で `client_id` を継承したクラスは、バックエンド側の設定キーとして使う秘密の扱いで、public にしない（digest のコメントで警告されている）。

### 9. UI イベント名は大文字小文字だけ違う別ウィジェットがあると届かなくなる（片側だけ確認。名前の仕組みは推定）
- OK ボタンのイベントが、別画面のウィジェットに `OkEvent`（綴りだけ違う）を足した時期から毎回届かず、時間切れで閉じた。名前を改めると復旧した。UE の名前（FName）は大文字小文字を区別せず、先に登録された綴りに揃うため、Verse 側のイベント名と画面側の呼び先が一致しなくなったとみられる（推定）。ビルドもエディタも通る。
- 「押しても Verse に届かない」ときは、クリックを奪う画像を疑う前に、digest 全体のイベント名を大文字小文字を無視して重複検索する。UI のイベント名はプロジェクト全体で大文字小文字を含めて一意にする。

## アンチパターン
- 押下の検出に `TriggerActivationEvent` を使う。
- 「ループ再生 = -1」のような他エンジンの慣習を持ち込む。
- `Prompt` の応答 struct に `string` を置く／`GetHealthPools()[0]` で決め打つ／`RequiredProgress` を 0 にできる @editable。

## 関連
- [TimerAndPlayable.md](TimerAndPlayable.md)
- [../03_UI_Presentation/MenuInputMapping.md](../03_UI_Presentation/MenuInputMapping.md)
- [../04_Gameplay_Platform/ConversationsAndPersonaNpc.md](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
- [../04_Gameplay_Platform/NpcSpawnerDevices.md](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [../04_Gameplay_Platform/HealthPipeline.md](../04_Gameplay_Platform/HealthPipeline.md)
