# メニュー表示中の入力（Input Mapping の付け外し・押下イベント・使えない入力アクション）

> 要約: メニューを出している間にタブ送りや戻るのキーが効かない、閉じて開き直すと反応しない、1回押しで2回進む、というときの決まりです。Mappingの付け外しと、待つイベントの選び方がポイントです。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## メニューを開くと入力が届かない

`ui_input_mode.All`の間は、キャラクター操作の入力アクションが届きません。代わりに使うUI用の入力アクション（`/Verse.org/Input/UI`のNextTabなど）は、`MenuNavigationMapping`を有効にしないと届かず、この設定は既定で無効です。

付け外しにも落とし穴があります。閉じてすぐ開き直すと、古いWidgetの後始末（`RemoveInputMapping`）が新しいWidgetの`AddInputMapping`より後に来て、開いたのに入力が効かなくなります。

また、`GetInputEvents(Action).TriggerActivationEvent`は、押したときと離したときの両方で届くことがあります。ダイアログを閉じた直後に、下のメニュー画面まで閉じてしまう二重処理が起きました。

## 設定するときの決まり

### 1. MenuNavigationMappingは表示中だけ、参照カウントで付け外す

```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

# 呼び出し側: メニューの Show で Acquire、Hide（defer）で Release を呼ぶ
menu_input_counter := class:
    var Counts:[player]int = map{}

    Acquire(Player:player):void =
        N := Counts[Player] or 0
        if (N = 0, Input := GetPlayerInput[Player]):
            Input.AddInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = N + 1) {}

    Release(Player:player):void =
        N := Counts[Player] or 0
        if (N <= 1, Input := GetPlayerInput[Player]):
            Input.RemoveInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = Max(N - 1, 0)) {}

# 押した瞬間だけ待つ（入力を取れないプレイヤーでは終わらせない）。呼び出し側は suspends の文脈で呼ぶ
AwaitPress(Player:player, Action:input_action(logic))<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Action).BeginDetectEvent.Await()
    else:
        Sleep(Inf)
```
（型チェック済み・v44.00）

表示するときに`PlayerInput.AddInputMapping(MenuNavigationMapping)`を呼び、閉じたら外すのが基本です。上の`menu_input_counter`は、メニューのShowで`Acquire`、Hide（defer）で`Release`を呼ぶ部品です。プレイヤーごとの利用数を数えて、0になったときだけ`RemoveInputMapping`します。同じ処理が3か所目に増えそうなら、こうして共通化しましょう。

`GetPlayerInput`は`/Verse.org/Input`のものを使います（`/UnrealEngine.com/ControlInput`版は非推奨です）。

キャラクター操作のMappingは既定で有効なので、外さないでください。外すと移動できなくなります。`InteractMapping`はv44.00のdigestで`@experimental`が付いていませんが、既定で有効かは分からないので、足すだけで外しません。

### 2. 押した瞬間だけ欲しい入力はBeginDetectEventを待つ

タブ送りや決定のような「1回押したら1回」の操作は、上のコードの`AwaitPress`のように`GetInputEvents(Action).BeginDetectEvent.Await()`を使います。`TriggerActivationEvent`は、Backで閉じるような、離しが後から来ても害のない操作にだけ使ってください。

1回の押下では、`BeginDetectEvent`、（`DetectionOngoingEvent`）、`TriggerActivationEvent`、`EndDetectEvent`の順に届きます。`BeginDetectEvent`と`EndDetectEvent`は必ず1対で発火するので、押下を数えるなら`BeginDetectEvent`が確実です。

離したときにも届く現象は実機で確認しましたが、原因は推定で、確認が必要です。`logic`の値が押下でtrue、離しでfalseになっている可能性があり、そうならtrueのときだけ処理する手もあります。こちらはまだ試していません。

### 3. 使えるUI入力と既定キー

| アクション | キーボード | パッド |
|---|---|---|
| NextTab / PreviousTab | E / Q | RB / LB |
| NextPage / PreviousPage | C / Z | RT / LT |
| Back | Esc | ビュー（Back）ボタン |

### 4. 使えない（参照禁止の）入力アクション

`IA_UI_PrimaryBack`（パッドB相当）、`IA_UI_PrimaryForward`、`/CommonUI/GenericInputActionDataTable`は参照禁止です。コンパイルは通るのに、保存時の検証で「Disallowed reference」になります。保存した後は、出力ログに`LogValkyrieValidation: Error: Disallowed reference`が出ていないか確認してください。

参照許可リストに載っていても、`InternalOnly`のもの（`IA_SwitchHotbar`など）は不正な参照になります。

そのため、v43.xではパッドのBボタンで閉じるUIは作れません（v44.00では確かめていません）。戻るにはBack（Esc / ビューボタン）を使いましょう。EscはFortnite側のメニューに取られて届かないこともあるので、武器のセカンダリなど別の入力にも割り当てておくのがオススメです。

### 5. 付け外しの結論: 参照カウントを既定にする。「外さず毎回付ける」は要確認

実は、実機の記録が食い違っています。

閉じるときに外さない形にそろえたところ、`MenuNavigationMapping`が導入画面を出した時点から有効のままになりました。EscがUI Backに、EがNextTabに取られて、Fortniteメニューもインタラクトも効かなくなったので、使う画面が無くなったら外すのが正しい形です。

一方で、途中参加者がMenuやOKを押せなかった件では、`RemoveInputMapping`をやめて出すたびにAddするだけにすると直りました。ただ、確認は1回だけで、Escが取られる症状をまた招く危険があります。

途中参加者が押せなくなる原因の候補は2つあり、どちらも推測です。

- 数が0から1になるときだけMappingを付けていて、一度付け損ねると二度と付かない
- キャラクターが出る前に、操作用UIの土台を足したままにしている

結論として、1の参照カウント（0になったときだけ外す）を基本にします。付け損ねの対策として、`respawned`などのキャラクター出現のタイミングで確かめて付け直します。ただし周期的な再Addは入力を壊すので（7）、「同じキャラクターにまだ付けていない」ときだけAddしてあげましょう。

「外さず毎回付ける」でEsc / Eを奪わずに途中参加者の問題が直せるかは、まだ確かめていません。開くキーの入力アクションがMCPから書き換えられない一覧にある場合は、[TouchInputUI](TouchInputUI.md)を見てください。

### 6. v44.00のScene Graph Input（`@experimental`。公開できない）

v44.00には新しい入力の仕組みもあります。`@experimental`なので公開する島では使えません。ここはdigestの宣言とリリースノートがもとで、実行時の挙動は確認していません。

`player_input.AddMapping(InputMapping)<transacts>:cancelable`は、呼ぶたびに1つの「hold」になり、すべてのholdがCancelされるまでmappingが有効です。返ってきた`cancelable`のCancelは、その呼び出しの分だけを外します。これなら1の参照カウントを自前で書かなくて済みます。ただ、公開する島では1の`AddInputMapping` / `RemoveInputMapping`と参照カウントを使ってください。`RemoveInputMapping`ではholdが外れないので、両方を混ぜてはいけません。

`player_input.Subscribe(E:entity, Priority:rational)<transacts>:cancelable`を使うと、entityが`input_event`のscene eventを受け取ります。componentの`OnReceive`をoverrideして、`logic_input_event` / `float_input_event` / `vector_input_event`に型で当てて処理します（`input_event(t)`のままでは当てられません）。`true`を返すとconsumeして、優先度の低い方には届きません。entityがシーンに無い間は届かず、戻れば購読し直さなくても届きます。

優先度は`InputPriorities`の帯で、高い順に`Modal` / `Menu` / `HUD` / `Game`です。間が広く空いているので自分の優先度を挟めて、同じ優先度なら購読した順になります。ダイアログを`Modal`、メニューを`Menu`にしてconsumeすれば、2の二重処理は避けられる見込みですが、未検証です。

`input_event`の中身は`Player`、`Action`、`Value`（EndDetectでは0）、`Phase`（`input_evaluation_phase`: BeginDetect / DetectionOngoing / TriggerActivation / CancelActivation / EndDetect）、`ElapsedSeconds`です。押下を1回数える場合は、`Phase = BeginDetect`かTriggerActivationを選びます。

リリースノートには次の制限があります。

- 入力はサーバーにだけ届く
- consumeしても、移動や射撃などのFortnite側の操作は止まらない
- 入力アクションを`=`で比べると、一致していても失敗することがある
- `Move`の`Left`成分は、右へ動くと正の値になる

`GetInputEvents`はサーバーのセットアップ中に購読します。`<predicts>`のハンドラはクライアントでも動きます。

### 7. 同じMappingをループで何度もAddしない。キャラクターごとに1回

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# 周期ループからは呼ばない。呼び出し側: キャラクター出現（リスポーン）などのきっかけのハンドラ。
# 退出したプレイヤーの行は、退出のハンドラから Forget で消す
mapping_once := class:
    var AddedChar<private>:[player]fort_character = map{}

    IsAddedFor<private>(Player:player, Char:fort_character)<transacts><decides>:void =
        Prev := AddedChar[Player]
        Prev = Char

    Ensure(Player:player, Mapping:input_mapping):void =
        if:
            Char := Player.GetFortCharacter[]
            not IsAddedFor[Player, Char]
            Input := GetPlayerInput[Player]
        then:
            Input.AddInputMapping(Mapping)
            if (set AddedChar[Player] = Char) {}

    # 退出したプレイヤーの行を消す
    Forget(Player:player):void =
        var Rest:[player]fort_character = map{}
        for (Key -> Value : AddedChar, Key <> Player):
            if (set Rest[Key] = Value) {}
        set AddedChar = Rest
```
（型チェック済み・v44.00）

同じ`fort_character`には1回だけAddして、リスポーンでキャラクターが替わったらもう一度Addするコードです。キャラクターが出る前はAddしません。

以前、押下を待つ`race`を一定間隔でやり直すループが、毎周`AddInputMapping(RangedWeaponMapping)`を呼んでいました。メニューを開くWeaponSecondaryも同じMappingに含まれるため、乗り物から降りた後などにメニューが開かなくなりました。何度Addしても増えない、という前提は誤りで、壊れた状態はそのセッション中は戻りません。原因は、呼ぶたびにAddする待ち関数と、一定間隔の再評価が重なったことでした。原因を探すときは、リビジョン履歴で「いつから」を絞ると早いです。

記録は、セッション寿命の持ち主に置きます。モジュールの`weak_map(player, …)`は保存データになるので注意してください（[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)）。退出した人の行は消します。

実機で効かなかった対処も残しておきます。

- 降りた後に`MenuNavigationMapping`をAddする（5のEscが取られる話ともぶつかる）
- 降りた直後に`RangedWeaponMapping`をAddする
- 乗り物用のカメラや操作デバイスを外す順番を入れ替える

「座ると武器の入力が切れて足し直されない」という説も、装備しただけで壊れるのが観察されて、外れでした。押すたびや開くたびにAddするような、周期的ではない箇所でも害になるかは、未検証です。

参照カウントの`Release`は`defer`で呼んであげましょう。raceで負けて外から止められると、回数が戻らなくなるためです（ビルドまでで未検証）。

### 8. ボタンにキーを割り当てる: `TriggeringInputAction`

（型チェック済み・v44.00。実機は未確認）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

# 置き場所: レベルに 1 つ置くデバイス。開始時にいる各プレイヤーに、F キーでも押せるボタンを出す
key_button_device<public> := class(creative_device):
    Label<localizes>:message = "使う"

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            Show(Player)

    Show(Player:player):void =
        Button := button_regular{DefaultText := Label}
        # InventoryMenuMapping の Use（F）で OnClick が発火する
        set Button.TriggeringInputAction = option{Use}
        Button.OnClick().Subscribe(OnClicked)
        if (Input := GetPlayerInput[Player], PlayerUI := GetPlayerUI[Player]):
            # この Mapping を足しておかないと入力が届かない
            Input.AddInputMapping(InventoryMenuMapping)
            PlayerUI.AddWidget(Button, player_ui_slot{InputMode := ui_input_mode.All})

    OnClicked(Message:widget_message):void =
        Print("Clicked")
```

画面のボタンを、Fキーでも押せるようにするデバイスです。`button`（`/UnrealEngine.com/Temporary/UI`）と`button_loud` / `button_regular` / `button_quiet`（`/Fortnite.com/UI`）には`var TriggeringInputAction:?input_action(logic)`があり、入れたアクションで`OnClick`が発火します。

フォーカスが無くてもキーを押すだけで反応して、キー表示もパッドとキーボードで切り替わるとされています。これはv39.50の頃の公開情報がもとで、まだ確かめていません。大事なのは、そのアクションを含むMappingをUIを出すときに`AddInputMapping`しておくことです。忘れると、ふつうのボタンのままになります。

使えるアクションは、`/Verse.org/Input/UI`のMappingごとに決まっています。

| Mapping | アクション |
|---|---|
| `MenuNavigationMapping` | 3の表のものです。 |
| `InventoryMenuMapping` | Use（F / パッド上ボタン）、Inspect（I / 左ボタン）、Sort（V / 右スティック押し込み）、Drop（X / 左スティック押し込み）です。 |
| `CraftingMenuMapping` | Craft / Inspect / Favorite / Scrapです。 |
| `MapMenuMapping` | Track / PlaceMarker / Reset / ToggleView / ZoomIn / ZoomOutです。 |

付け外しは1・5・7のとおりにします。上のサンプルは付ける側だけなので、外すときは1の形を使ってください。

## やりがちな失敗

- 「Addは何度呼んでも同じ」ではありません。ループや待ち直しのたびに`AddInputMapping`すると、入力が壊れます。
- 閉じるたびに無条件で`RemoveInputMapping`すると、開き直したときに入力が効かなくなります。
- タブ切り替えに`TriggerActivationEvent`を使うと、1回押しで2タブ進むことがあります。
- `IA_UI_PrimaryBack`はビルドが通っても使えないので、それだけで大丈夫と判断しないでください。

## 確認したこと
- 片側だけ確認: このページの内容は実機での記録がもとです。
- digestの宣言で確認: `player_input.AddInputMapping` / `RemoveInputMapping` / `GetInputEvents`。
- 要確認: 2の離したときにも届く原因と、5の「外さず毎回付ける」の扱い。
- 片側だけ確認（v43.10実機）: 5の外さないと他の操作が効かなくなること。
- 未検証: 5の途中参加者の原因候補、6の二重処理を避ける形、7の周期でないAdd、`defer`での解放（ビルドまで）。
- 片側だけ確認（v43.10。1回の確認）: 7のループで何度もAddすると壊れること。
- 6のScene Graph Inputは、digestの宣言とv44.00のリリースノートがもとです。
- 未検証: 8のフォーカス無しでの反応（v39.50の頃の公開情報）。サンプルは型チェックまでです。

## 関連
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [TouchInputUI](TouchInputUI.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
