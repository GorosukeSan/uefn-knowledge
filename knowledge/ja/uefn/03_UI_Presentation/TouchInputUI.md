# タッチ端末向けの UI・入力

> 要約: PCでは動くのに、スマホではUIが崩れる、ボタンが押せない、そもそも始められない、というときのタッチ向けの作り方をまとめます。
> 対象: UEFN v44.00

## スマホで何が困るのか

Fortniteのスマホ操作には、インタラクトの常設ボタンがありません。標準のタッチUIのインタラクトボタンは、インタラクトできる物を見ているときにしか出ません。また、ActionWidget（キーの絵）はタッチ端末では表示されません（[ActionWidgetでキーのアイコンを出す](ActionWidgetKeyIcons.md)）。

PCでキーを押してもらう前提のまま作ると、ここで詰まります。

## 作り方
### 1. タッチかどうかの判定は「何を知りたいか」で選ぶ

判定に使うものは2つあって、知りたいことで使い分けます。`PreferredInputMethod`は、キーボード/マウス・パッド・タッチを切り替えると更新される、今優先の入力方法です。`AvailableInputDevices`の方は機器の接続や切断で実行中に更新されますが、`Touch`はプラットフォームが対応しているかを表すので、セッション中は変わりません。

| 知りたいこと | 使う物 | 根拠 |
|---|---|---|
| 今どの入力で操作しているか（HUDの配置、ボタンの要不要） | `GetPlayerInput[Player].PreferredInputMethod`（`/Verse.org/Input`の`input_method`: KeyboardAndMouse / Gamepad / Touch）。変更通知が無いので、一定の間隔で読みます | digestの宣言 |
| 端末がタッチ対応か（セッション中は変わりません） | `player_input.AvailableInputDevices.Touch` | digestの宣言 |

デスクトップでは`Keyboard`と`Mouse`はプラットフォームが対応しているかを返すので、常にtrueです（digest（v44.00））。そのため、「キーボードがつながっているか」の判定には使えません。

`PreferredInputMethod`は使っている入力で変わるので、モバイルでもコントローラーで操作していれば`Gamepad`になります。HUDはパッド配置にしましょう。

`PreferredInputMethod`の変更を知らせるイベントは、v44.00時点のdigestにありません。表示する瞬間に1回読むか、Verseの`Sleep`ループで0.25秒ごとなど、一定の間隔で読みます。「表示の依頼が変わるときだけ読み直す」作りだと、途中でタッチとパッドを切り替えても追従しません。

UMGだけで入力方法を判定する部品もv44.00時点では無いので、Verseで判定して、Verseフィールド（logic）でWBPのVisibilityに渡します。FeatureLevelSwitchやNiagara品質のような描画系の判定は、入力方法を表す物ではないので、代わりに使わないでください。

標準HUDの位置はVerseから取れません。`PreferredInputMethod`ごとに画面割合を仮置きして、実機で調整します。仮置きの値であることは、記録に書いておきましょう。

#### 1回だけ読む場合と、一定の間隔で読む場合

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Input }

# タッチで操作しているかを読む例
touch_ui_device<public> := class(creative_device):

    # 今優先の入力方法がタッチなら成功。取れないとき（Player が抜けた等）は失敗
    IsTouch(Player:player)<transacts><decides>:void =
        Input := GetPlayerInput[Player]
        Input.PreferredInputMethod = input_method.Touch

    # 1 回だけ読む: 表示する瞬間に判定して、その表示の間は変えない
    ShowOnce(Player:player):void =
        if (IsTouch[Player]):
            Print("touch layout")
        else:
            Print("default layout")

    # 一定の間隔で読む: 変わったときだけ UI を更新する。Player が抜けたら終わる
    WatchInput(Player:player)<suspends>:void =
        var WasTouch:logic = logic{IsTouch[Player]}
        loop:
            Sleep(0.25)
            if (not GetPlayspace().GetPlayers().Find[Player]):
                return
            NowTouch := logic{IsTouch[Player]}
            if (NowTouch <> WasTouch):
                set WasTouch = NowTouch
                Print("input method changed")   # ここで UI を更新する

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            ShowOnce(Player)
            spawn{WatchInput(Player)}
```

ShowOnceは、画面を出す瞬間に1回だけ判定して、その画面が出ている間は変えません。入力方法を途中で切り替えても追従しないので、追従させたい場合はWatchInputの方を使います。

WatchInputは`Sleep`ループで読んで、変わったときだけUIを更新します。プレイヤーが抜けて`GetPlayers()`の一覧からいなくなったら終わります。呼び出し元は`OnBegin`の`spawn`です。

### 2. タッチボタンから押下をVerseに届ける

WBPのCustom Buttonは、Triggering Input Actionを入れておくと、プレイ中のHUDでもタッチで押せます（公式ドキュメント）。ホットバーの欄なら`IA_CustomHotbarSlot2`や`3`などを、ボタンごとに分けて入れます。Verse側で`HotbarMapping`を足して、ボタンのOn ClickをVerseフィールドのeventにつなぐと、押下がVerseに届きます。キーボードやパッドで同じ入力をしたときも、同じeventが来ます。

HotbarMappingは、人ごとの参照数を数えて付け外しします。二重に付けたり外し忘れたりするのを防げますし、複数のHUDが同時に出ていても、先に閉じた画面が他のタップを止めずに済みます。

ノッチ対策には、タッチのときだけ余白を広げた複製ウィジェットを出します。

### 3. 案内の文言はタッチ用に別にする

ActionWidgetと枠画像をVisibilityバインドで隠しておきます。ただ、文言が「キーで拍手」のようにキー前提だと、絵だけが消えて頭の欠けた文が出ます。そのため、文は「Tap to clap!」のように別の文言として用意します。

インタラクトの常設ボタンが無いので、案内の札そのものを透明ボタンで覆ってタップ領域にします。「タップで〜」だけでは札が押せることが伝わらないので、どこを押すのかまで書きます。

ただし、「左上の」のような画面上の位置は、文にもコメントにも書かないようにしましょう。ボタンを動かしたときに、古い位置がコメントやmessageに残ってしまいます。

### 4. 標準のインタラクト表示で始める（スマホで始められない問題）

範囲内でどこを向いてもEで始められる独自入力だけだと、スマホでは始められません。標準の表示を出すには、`basic_interactable_component`派生の見えない箱（`SM_VolumeBox`）を実行時に作り、`SetPresentableToPlayers`で見せる相手を絞ります。レベルに配置したentityではなく、実行時に作った箱に使ってください。

箱が大きいとカメラが箱の中に入って表示が出ないので、一回りずつ大きい箱を重ねます。

標準表示に寄せるか、専用の参加ボタンにするかは、作り込み量との兼ね合いです。

### 5. 「Eキー」の受け方が2系統ある

ActionWidgetの絵は`IA_Interact`ですが、入力トリガーデバイスの「クリエイティブ入力 カスタム6（インタラクト）」は別のアクションです。ユーザーのキー設定によっては、標準のキーと違うことがあります。入力トリガーの「標準アクション」で選べるのは、射撃・照準・しゃがむ・ダッシュ・ジャンプだけです。

Verseの`(/Fortnite.com/Input:)Character`にある入力は次のとおりです。Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Moveです（v44.00のdigest。Interact・InteractMapping・Moveに`@experimental`は付いていません）。カスタム6を`Character.Interact`のサブスクライブに置き換えると、案内の絵と一致します。

ただしEnhanced Input版は入力の消費ができず、持っているアイテムの使用や照準も同時に出ます。消費が要る所は置き換えないでください。

開くキーの入力アクションが、MCPから書き換えられない入力一覧にある場合もあります。そのときは、キー側のコンポーネントを、エディタの手作業で別のアクション（例: 右クリックの`IA_WeaponSecondary`）へ差し替えます。右クリックが他の機能とぶつかる範囲では、開かない条件を付けましょう。

### 6. 標準のタッチボタンの位置・表示を開発者が決める

標準のタッチボタンは、次の手順で配置を変えられます（公式ドキュメント）。

1. WBPのrootをCanvasにします
2. 動かしたいボタンごとに`Touch Control Layout Override`を置き、Action（Jump・Shoot・Aim・Crouch・Sprintなど）、Hide from Layout、Icon Override、Color Overrideを設定します
3. 位置はCanvasスロットのアンカーで決め、**Apply Canvas Transformをオンにします**（オフだと位置が無視されます）
4. HUD ControllerデバイスのOverride Touch LayoutにそのWBPを入れて、デバイスを有効にします

置かなかったボタンはデフォルトのままです。別のレイアウトに切り替えたい場合は、別のWBPを指す別のHUD Controllerデバイスを有効にします。有効なOverride Touch Layoutが無ければ、デフォルトのボタンに戻ります。

動かせるボタンは、Jump・Shoot・Crouch・Reload・Secondary Ability・Sprint・Backpack・Map Ping・Toggle Autofire・Toggle Mapです。乗り物では、Boost・Horn・Brake・Aim・Brake/Coast・Switch Seat・Throttleです。隠したボタンはタッチ端末で押せなくなるので、そのゲームで要る操作は隠さないでください。

Verseでデフォルトアクションのサブスクライブをやめた場合も、対応するタッチボタンが自動で隠れます。サブスクライブに数えられるのは、`input_events`のTriggerActivationEvent・BeginDetectEvent・DetectionOngoingEvent・EndDetectEvent・CancelActivationEventのどれかです。

mapping単位でまとめて隠すなら`player_input.RemoveInputMapping`、戻すなら`AddInputMapping`です。既存のmappingは、TraversalMapping（移動・ジャンプ系）とRangedWeaponMapping（武器系）です。

## 版による違い

v43.12まで、digestの`available_input_devices`の説明は「`Keyboard`と`Mouse`はエンジンが1つの機能としてまとめているので常に同じ値」でした。デスクトップで常にtrueとは書かれていませんでした。

## やってしまいがちなこと

- キーの絵を隠すだけでなく、文言もタッチ用に変えてください
- 文やコメントに、ボタンの位置を書かないでください
- 途中の切り替えに追従したい場合、入力方式を1回だけ読んで固定してはいけません
- `AvailableInputDevices.Touch`で出し分けると、タッチ対応の端末をパッドで遊ぶ人にもタッチ用UIが出ます（`Touch`が表すのは、プラットフォームが対応しているかです）
- `AvailableInputDevices.Keyboard` / `Mouse`では、PCのキーボードの有無は判定できません（デスクトップでは常にtrueです）

## 関連
- [ActionWidgetでキーのアイコンを出す](ActionWidgetKeyIcons.md)
- [モバイルで消える・粗くなる・暗くなる物のチェックリスト](MobileRenderingChecklist.md)
- [ゲームパッドのフォーカスと方向移動](GamepadFocusNavigation.md)
