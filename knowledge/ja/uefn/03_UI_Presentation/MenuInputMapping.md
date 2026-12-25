# メニュー表示中の入力（Input Mapping の付け外し・押下イベント・使えない入力アクション）

> 要約: メニューを出している間にタブ送りや戻るのキーが効かない、閉じて開き直すと反応しない、1回押しで2回進む、というときの決まりです。Mappingの付け外しと、待つイベントの選び方がポイントです。
> 対象: UEFN v44.00

## メニューを開くと入力が届かない

`ui_input_mode.All`の間は、キャラクター操作の入力アクションが届きません。代わりに使うUI用の入力アクション（`/Verse.org/Input/UI`のNextTabなど）は、`MenuNavigationMapping`を有効にしないと届かず、この設定はデフォルトで無効です。

付け外しにも落とし穴があります。閉じてすぐ開き直すと、古いWidgetの後始末（`RemoveInputMapping`）が新しいWidgetの`AddInputMapping`より後に来て、開いたのに入力が効かなくなります。

また、`GetInputEvents(Action).TriggerActivationEvent`は、押したときと離したときの両方で届くことがあります。ダイアログを閉じた直後に、下のメニュー画面まで閉じてしまう二重処理の原因になります。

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

# 押した瞬間だけ待つ（入力を取れないプレイヤーでは終わらせない）。<suspends> の付いた関数の中から呼ぶ
AwaitPress(Player:player, Action:input_action(logic))<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Action).BeginDetectEvent.Await()
    else:
        Sleep(Inf)
```
（型チェック済み・v44.00）

表示するときに`PlayerInput.AddInputMapping(MenuNavigationMapping)`を呼び、閉じたら外すのが基本です。上の`menu_input_counter`は、メニューのShowで`Acquire`、Hide（defer）で`Release`を呼ぶクラスです。プレイヤーごとの利用数を数えて、0になったときだけ`RemoveInputMapping`します。同じ処理が3か所目に増えそうなら、こうして共通化しましょう。

`GetPlayerInput`は`/Verse.org/Input`のものを使います（`/UnrealEngine.com/ControlInput`版は非推奨です）。

キャラクター操作のMappingはデフォルトで有効なので、外さないでください。外すと移動できなくなります。`InteractMapping`（v44.00のdigestでは`@experimental`なし）も、足すだけにして外しません。

### 2. 押した瞬間だけ欲しい入力はBeginDetectEventを待つ

タブ送りや決定のような「1回押したら1回」の操作は、上のコードの`AwaitPress`のように`GetInputEvents(Action).BeginDetectEvent.Await()`を使います。`TriggerActivationEvent`は、Backで閉じる操作のように、キーを離したときのイベントが後から来ても困らない所にだけ使ってください。

1回の押下では、`BeginDetectEvent`、（`DetectionOngoingEvent`）、`TriggerActivationEvent`、`EndDetectEvent`の順に届きます（digestの説明）。`BeginDetectEvent`と`EndDetectEvent`は必ず1回ずつ対で呼ばれるので、押下を数えるなら`BeginDetectEvent`が確実です。

### 3. 使えるUI入力とデフォルトキー

| アクション | キーボード | パッド |
|---|---|---|
| NextTab / PreviousTab | E / Q | RB / LB |
| NextPage / PreviousPage | C / Z | RT / LT |
| Back | Esc | ビュー（Back）ボタン |

### 4. 使えない（参照禁止の）入力アクション

`IA_UI_PrimaryBack`（パッドB相当）、`IA_UI_PrimaryForward`、`/CommonUI/GenericInputActionDataTable`は参照禁止です。コンパイルは通るのに、保存時の検証で「Disallowed reference」になります。保存した後は、出力ログに`LogValkyrieValidation: Error: Disallowed reference`が出ていないか確認してください。

参照許可リストに載っていても、`InternalOnly`のもの（`IA_SwitchHotbar`など）は不正な参照になります。

そのため、v43.xでは、パッドのBボタンで閉じるUIは作れません。戻るにはBack（Esc / ビューボタン）を使いましょう。EscはFortnite側のメニューに取られて届かないこともあるので、武器のセカンダリなど別の入力にも割り当てておくのがオススメです。

### 5. 付け外しの結論: 参照カウントを基本にする

閉じるときに外さない形にすると、`MenuNavigationMapping`が、最初に画面を出した時点から有効のままになります。v43.10のセッションでは、EscがUI Backに、EがNextTabに取られて、Fortniteメニューもインタラクトも効かなくなりました。使う画面が無くなったら外すのが正しい形です。

参照カウントで気をつけたいのは、付け損ねです。

- 数が0から1になるときだけMappingを付ける作りだと、一度付け損ねると二度と付きません。
- キャラクターが出る前に付けないようにします（7）。

そこで、1の参照カウント（0になったときだけ外す）を基本にして、`respawned`などのキャラクター出現のタイミングで確かめて付け直します。ただし一定間隔でAddし直すと入力が効かなくなるので（7）、「同じキャラクターにまだ付けていない」ときだけAddしてあげましょう。

開くキーの入力アクションがMCPから書き換えられない一覧にある場合は、[タッチ端末向けのUI・入力](TouchInputUI.md)を見てください。

### 6. v44.00のScene Graph Input（`@experimental`。公開できない）

v44.00には新しい入力の仕組みもあります。`@experimental`なので公開する島では使えません。次の内容は、digestの宣言とリリースノートの説明です。

`player_input.AddMapping(InputMapping)<transacts>:cancelable`は、呼ぶたびに1つの「hold」になり、すべてのholdがCancelされるまでmappingが有効です。返ってきた`cancelable`のCancelは、その呼び出しの分だけを外します。これなら1の参照カウントを自前で書かなくて済みます。ただ、公開する島では1の`AddInputMapping` / `RemoveInputMapping`と参照カウントを使ってください。`RemoveInputMapping`ではholdが外れないので、両方を混ぜてはいけません。

`player_input.Subscribe(E:entity, Priority:rational)<transacts>:cancelable`を使うと、entityが`input_event`のscene eventを受け取ります。componentの`OnReceive`をoverrideして、`logic_input_event` / `float_input_event` / `vector_input_event`のどれかにキャストして処理します（`input_event(t)`のままではキャストできません）。`true`を返すと入力がそこで消費（consume）されて、優先度の低い方には届きません。entityがシーンに無い間は届かず、戻ればサブスクライブし直さなくても届きます。

優先度は`InputPriorities`に用意されていて、高い順に`Modal` / `Menu` / `HUD` / `Game`です。間が広く空いているので自分の優先度を挟めて、同じ優先度ならサブスクライブした順になります。ダイアログを`Modal`、メニューを`Menu`でサブスクライブして、ダイアログの側でconsumeすると、下のメニューには届きません。

`input_event`の中身は`Player`、`Action`、`Value`（EndDetectでは0）、`Phase`（`input_evaluation_phase`: BeginDetect / DetectionOngoing / TriggerActivation / CancelActivation / EndDetect）、`ElapsedSeconds`です。押下を1回数える場合は、`Phase = BeginDetect`かTriggerActivationを選びます。

リリースノートには次の制限があります。

- 入力はサーバーにだけ届く
- consumeしても、移動や射撃などのFortnite側の操作は止まらない
- 入力アクションを`=`で比べると、一致していても失敗することがある
- `Move`の`Left`成分は、右へ動くと正の値になる

`GetInputEvents`はサーバーのセットアップ中にサブスクライブします。`<predicts>`のハンドラはクライアントでも動きます。

### 7. 同じMappingをループで何度もAddしない。キャラクターごとに1回

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# 周期ループからは呼ばない。呼び出し側: 参加や復帰などのきっかけのハンドラ。同じ fort_character なら何もしない。
# 退出したプレイヤーの記録は、退出のハンドラから Forget で消す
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

    # 退出したプレイヤーの記録を消す
    Forget(Player:player):void =
        var Rest:[player]fort_character = map{}
        for (Key -> Value : AddedChar, Key <> Player):
            if (set Rest[Key] = Value) {}
        set AddedChar = Rest
```
（型チェック済み・v44.00）

同じ`fort_character`には1回だけAddして、違う`fort_character`が返ったときだけもう一度Addするコードです。キャラクターが出る前はAddしません。

v44.10では、復帰しても`fort_character`は同じ物のままです（[人に物をくっつける](../02_SceneGraphDesign/PlayerEntity.md)）。そのため、復帰のきっかけで`Ensure`を呼んでもAddは増えません。まだ付いていなかった人には、そこで付きます。

足したMappingは、復帰しても残ります。v44.10で`TraversalMapping`を使って確かめると、足した状態も外した状態も、復帰したあとまで続きました。復帰のたびにAddし直す必要はありません。

避けたいのは、押下を待つ`race`を一定間隔でやり直すループが、毎周`AddInputMapping(RangedWeaponMapping)`を呼ぶ形です。v43.10のセッションでは、メニューを開くWeaponSecondaryも同じMappingに含まれていたため、乗り物から降りた後などにメニューが開かなくなりました。何度Addしても増えない、という前提は誤りです。一度効かなくなると、そのセッション中は元に戻りませんでした。

記録は、セッションの間ずっと残るオブジェクトに持たせます。モジュールの`weak_map(player, …)`は保存データになるので注意してください（[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)）。退出した人の記録は消します。

いったん効かなくなると、次の対処をしても元に戻りませんでした。

- 降りた後に`MenuNavigationMapping`をAddする
- 降りた直後に`RangedWeaponMapping`をAddする
- 乗り物用のカメラや操作デバイスを外す順番を入れ替える

参照カウントの`Release`は`defer`で呼んであげましょう。`race`でほかの処理が先に終わると、この処理は途中で取り消され、回数が戻らなくなるためです。

### 8. ボタンにキーを割り当てる: `TriggeringInputAction`

（型チェック済み・v44.00）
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
        # InventoryMenuMapping の Use（F）で OnClick が呼ばれる
        set Button.TriggeringInputAction = option{Use}
        Button.OnClick().Subscribe(OnClicked)
        if (Input := GetPlayerInput[Player], PlayerUI := GetPlayerUI[Player]):
            # この Mapping を足しておかないと入力が届かない
            Input.AddInputMapping(InventoryMenuMapping)
            PlayerUI.AddWidget(Button, player_ui_slot{InputMode := ui_input_mode.All})

    OnClicked(Message:widget_message):void =
        Print("Clicked")
```

画面のボタンを、Fキーでも押せるようにするデバイスです。`button`（`/UnrealEngine.com/Temporary/UI`）と`button_loud` / `button_regular` / `button_quiet`（`/Fortnite.com/UI`）には`var TriggeringInputAction:?input_action(logic)`があり、入れたアクションで`OnClick`のイベントが発生します。

大事なのは、そのアクションを含むMappingを、UIを出すときに`AddInputMapping`しておくことです。忘れると入力が届かず、ふつうのボタンのままになります。

使えるアクションは、`/Verse.org/Input/UI`のMappingごとに決まっています。

| Mapping | アクション |
|---|---|
| `MenuNavigationMapping` | 3の表のものです。 |
| `InventoryMenuMapping` | Use（F / パッド上ボタン）、Inspect（I / 左ボタン）、Sort（V / 右スティック押し込み）、Drop（X / 左スティック押し込み）です。 |
| `CraftingMenuMapping` | Craft / Inspect / Favorite / Scrapです。 |
| `MapMenuMapping` | Track / PlaceMarker / Reset / ToggleView / ZoomIn / ZoomOutです。 |

付け外しは1・5・7のとおりにします。上のサンプルは付ける側だけなので、外すときは1の形を使ってください。

## やりがちな失敗

- 「Addは何度呼んでも同じ」ではありません。ループや待ち直しのたびに`AddInputMapping`すると、入力が効かなくなります。
- 閉じるたびに無条件で`RemoveInputMapping`すると、開き直したときに入力が効かなくなります。
- タブ切り替えに`TriggerActivationEvent`を使うと、1回押しで2タブ進むことがあります。
- `IA_UI_PrimaryBack`はビルドが通っても使えないので、それだけで大丈夫と判断しないでください。

## 関連
- [ActionWidgetでキーのアイコンを出す](ActionWidgetKeyIcons.md)
- [ゲームパッドのフォーカスと方向移動](GamepadFocusNavigation.md)
- [タッチ端末向けのUI・入力](TouchInputUI.md)
- [プレイヤー単位Widgetの基底クラス](PlayerWidgetLifecycle.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
