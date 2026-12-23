# ゲームパッドのフォーカスと方向移動

> 要約: ゲームパッドで操作するメニューで、フォーカスが消えた、Closeボタンに移れない、決定が効かない、というときの直し方です。必須の設定と、方向移動の決まり方をまとめています。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## パッドだけ操作できなくなる

`player_ui.SetFocus`は、対象がフォーカスを受けられないと何もしません。エラーも出ないので、気づきにくいです。

フォーカス中のボタンがCollapsedになると、フォーカスが消えて、パッドでは何も操作できなくなります。また、方向入力でCloseなどの目的のボタンに移れないこともあります。ボタンごとの`navigation`設定は、MCPからは作れません。

## 直し方

### 1. WBPの必須設定

UserWidgetのクラス既定値で、`bIsFocusable = true`と`DesiredFocusWidget = <常に表示されるボタン>`を設定してください。ルートのWidgetがfocusableでないと、`SetFocus`は効きません。

フォーカスさせるボタン自体のVisibilityは`Visible`にします。`SelfHitTestInvisible`だとフォーカスが入りません。

エディタ側で保存したら、これらの値が元に戻っていた事例もあります。保存した後に、値を読み直して確認しましょう。

### 2. SetFocusは表示後（OnShown）に呼び、状態が変わったら掛け直す

```verse
# 断片: OnShown は自作の関数（Epic のイベントではない）
OnShown(PlayerUI:player_ui, Menu:menu_widget):void =
    PlayerUI.SetFocus(Menu.DefaultButton)   # canvas ではなく中身のボタン
```

メニューが表示されたら、中のボタンにフォーカスを当てるコードです。canvasはフォーカスできないので、中のボタンを直接指定しています。

OnShownはEpicのイベント名ではなく、このページで用意した関数の名前です。`AddWidget`した側が、1フレーム待った後などの表示できたと分かるタイミングで呼びます。

ページの切り替えや一覧の作り直しで、フォーカス先がCollapsedになる場合があります。そのときは「開く」処理をもう一度呼びます（表示中なら`SetFocus`の掛け直しだけです）。

#### 使用例: 表示してからボタンに当てる

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

menu_focus_device := class(creative_device):
    @editable
    OpenButton:button_device = button_device{}

    ConfirmText<localizes>:message = "決定"
    CloseText<localizes>:message = "閉じる"

    OnBegin<override>()<suspends>:void =
        Subscription := OpenButton.InteractedWithEvent.Subscribe(OnOpen)
        defer:
            Subscription.Cancel()
        Sleep(Inf)

    OnOpen(Agent:agent):void =
        if (Player := player[Agent], PlayerUI := GetPlayerUI[Player]):
            spawn{ShowMenu(Player, PlayerUI)}

    ShowMenu(Player:player, PlayerUI:player_ui)<suspends>:void =
        Confirm := button_loud{DefaultText := ConfirmText}
        Close := button_loud{DefaultText := CloseText}
        Menu := stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := Confirm}
                stack_box_slot{Widget := Close}
        Root := canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 0.5}, Maximum := vector2{X := 0.5, Y := 0.5}}
                    Alignment := vector2{X := 0.5, Y := 0.5}
                    SizeToContent := true
                    Widget := Menu
        PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
        # 表示されてから、canvas ではなくボタンに当てる
        Sleep(0.0)
        PlayerUI.SetFocus(Confirm)
        Confirmed := race:
            block:
                Confirm.OnClick().Await()
                true
            block:
                Close.OnClick().Await()
                false
            block:
                AwaitLeave(Player)
                false
        if (Player.IsActive[]):
            PlayerUI.RemoveWidget(Root)
        if (Confirmed?):
            Print("confirmed")

    AwaitLeave(Target:player)<suspends>:void =
        loop:
            Left := GetPlayspace().PlayerRemovedEvent().Await()
            if (Left = Target):
                break
```

WBPを使わず、Verseだけで作ったメニューの例です。`AddWidget`して1フレーム待ってから、canvasではなくボタンに`SetFocus`します。閉じるボタンは常に表示したままにして、行き場がなくならないようにしています。決定・閉じる・退出のどれかで待ちが終わるので、抜けた人のボタン待ちも残りません。パッドでの動きは実機で確かめていません。

### 3. フォーカス先を必ず1つ以上残す

一覧が0件のときに何も出さないと、フォーカスの行き場がなくなり、閉じる操作もできなくなります。「アイテムがありません」などのダミータイルを1枚出してあげましょう。

空き枠はCollapsedにせず、表示したまま`RenderOpacity`を下げて、押しても何もしない形がオススメです。グリッドが崩れず、フォーカスもちゃんと届きます（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)）。

### 4. 方向移動は「今のボタンの幅をその方向へ伸ばした範囲」にあるボタンへ移る

下を入力すると、今のボタンの横幅を真下に伸ばした帯に重なるボタンが候補になります。帯に掛からないボタンには移れません。

目的のボタンに届かない場合は、次のように対処します。

- Closeなどの当たり判定の幅を広げて、左右どのボタンの真下にも掛かるようにします（絵の幅の約2倍など）。
- 目的のボタンを上の列と同じStackBoxに入れて、縦位置と横位置を揃えます。どの画面比でも真下で届きます。
- 絵より大きく当たりを広げて、隣の列に重ねます。絵どおりの大きさでは移れなかった隣の列のボタンにも、数px重ねると移れました。透明ボタンはフォーカスが見えないので、見える枠を別に出してください。

商品が少ないタブで端のカードが消えると、移動の経路が切れます。項目数が変わる画面では、件数が一番少ないときにも届くかを確認してください。

### 5. 重なったダイアログの下にフォーカスが逃げないようにする

ダイアログで下のメニューを覆っても、止まるのはマウスだけです。ダイアログを出している間は、下のメニューを`SetEnabled(false)`にします（[WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)）。

### 6. パッドで決定が効かない2つの原因: 既定フォーカスが無い、SetFocusの時点でボタンが非表示

1つ目は、クラス既定値が`bIsFocusable = false` / `desiredFocusWidget = None`のままだったケースです。`ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)`で`true`とボタン名を設定して、Compileしてから保存します。1の値が戻らないかも、保存後に読み直してください。

2つ目は、`SetFocus`を含む`ShowUI`を呼んだ後で、OKボタンの表示フラグをtrueにしていたケースです。フォーカスを当てる時点ではボタンがCollapsedなので効きません。表示状態を先に決めてから`SetFocus`します。

最初のフォーカス先は、WBPのクラス既定値の`desiredFocusWidget`で決まります。Verse側の`SetFocus`はWBPを指すだけで、どのボタンにするかはWBP任せです。そのため、初期フォーカスを変えるのにVerseは要りません。

### 7. Verseからフォーカスするボタンを指定する

VerseからUMG内のボタンへ直接フォーカスを当てる方法は、v43.00の時点ではありません。ボタンごとの移動先指定（`navigation`）も`ListProperties`に出ず、`GetProperties`は「could not be read」になるので、MCPから読み書きできません。Bボタンも使えません（[MenuInputMapping](MenuInputMapping.md)）。

代わりに、`AddViewCondition`の実行先に、destinationContextとしてウィジェットのボタンと`SetFocus`を渡し、引数なしの関数として作ります。intの`SpotlightFocusRequest`の1000〜1999を各ボタンに割り当てる、のように合図を決めます。

ただ、マウスからパッドに持ち替えた瞬間に、CommonUIが`Focused desired target <WBP>`で既定ボタンへ当て直します。入力方法が変わった通知はVerseに無いので、`PreferredInputMethod`を0.25秒ごとに見て、パッドに変わったらもう一度フォーカスを移します（[TouchInputUI](TouchInputUI.md)）。

会話を閉じた直後の`SetFocus`は、メニューが有効に戻る前に届いて外れるかもしれません。これは推測で、まだ確かめていません。

### 8. 買えないときも購入ボタンを無効にしない

ボタンを無効にすると、パッドのフォーカスが外れてしまいます。購入ボタンは常に有効にしておき、払えるかは押された時点で判定してエラー音を出しましょう。これならダイアログ中に所持金が増えた場合も買えます。

エラー音の`audio_component`を、確定音と同じ経路にもう1つ置くと、先に受けた側が知らせを消費して、成功したのにエラー音が鳴る可能性があります。メニューの配下ではなくワールドに1つ置いて、共用してください。

音は`UEFN_Expose_CreativeSounds`で公開されているCreativeの音（`Target_Error_Cue`など）から選びます。`SetClassicDeviceOption`で拒否される場合は、`audio`プロパティに直接入れます。

## 避けたい書き方

- 飾りのつもりでボタンを`SelfHitTestInvisible`にすると、フォーカスできなくなります。
- `SetFocus(canvas)`を呼んでも効きません。効いたと思い込まないようにします。
- 0件の一覧で何も出さないと、閉じることもできなくなります。

## 確認したこと
- 片側だけ確認: このページの内容は実機での記録がもとです（v43.00）。
- 片側だけ確認: 6の決定が効かない原因（コードとWBPの読み取り。実機は未確認）。
- 片側だけ確認: 7の`AddViewCondition`を使う指定（実装で確認。別方式の実機は未確認）。
- 未検証: 会話を閉じた直後の`SetFocus`が外れる理由（推測）。
- 片側だけ確認: 8の購入ボタンの扱い（実装と読み戻し。パッド操作は未確認）。

## 関連
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
