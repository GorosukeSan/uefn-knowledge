# 重ね表示と表示切替（メニュー・ダイアログ・割り込み表示）

> 要約: メニューの上にダイアログを出す、ページを切り替える、HUDの上に割り込み表示を出す。そんなときに、`player_ui`へ何枚足すか、何で表示を切り替えるかの決め方をまとめます。
> 対象: UEFN v43.00

## 重ね表示でつまずくところ

先に、決まりを2つ押さえておきます（digestの説明）。

- `ui_input_mode.All`のWidgetは、すべての入力を受けます。`None`のWidgetは、入力を受けません。
- 描画の前後はZOrderで決まり、大きい方が手前です。`player_ui`の中では`player_ui_slot`のZOrder、canvasの中では`canvas_slot`のZOrderを使います。

入力を受ける画面を何枚も重ねたり、同じcanvasの中でZOrderをそろえたままにしたりすると、どれが手前で、どれが入力を受けるのかを管理しきれなくなります。

## どう組むか

### 1. 入力モードAllの画面は「1枚のcanvas（または1枚のWBP）」にまとめる

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# 1 枚の canvas にメニュー・暗幕・ダイアログをまとめ、開閉する部品
menu_layers<public> := class:
    Menu<public>:canvas = canvas{}
    Blocker<public>:color_block = color_block{}
    Dialog<public>:canvas = canvas{}
    MenuButton<public>:button_regular = button_regular{}
    CloseButton<public>:button_regular = button_regular{}

    # 画面を作るとき 1 回だけ呼ぶ。ダイアログと暗幕は最初は隠しておく
    MakeMenuRoot<public>():canvas =
        Root := canvas{}
        Root.AddWidget(canvas_slot{Widget := Menu, ZOrder := 0})
        Root.AddWidget(canvas_slot{Widget := Blocker, ZOrder := 50})
        Root.AddWidget(canvas_slot{Widget := Dialog, ZOrder := 100})
        # ボタンは Menu / Dialog の canvas の中に入れる（SetFocus の対象がツリーに必要）
        Menu.AddWidget(canvas_slot{Widget := MenuButton})
        Dialog.AddWidget(canvas_slot{Widget := CloseButton})
        Blocker.SetVisibility(widget_visibility.Collapsed)
        Dialog.SetVisibility(widget_visibility.Collapsed)
        Root

    # 呼ぶ側: プレイヤーごとに menu_layers を 1 つ作り、開始処理から Show(Player) を呼ぶ。入力モード All の画面はこの Root の 1 枚だけにする
    Show<public>(Player:player):void =
        if (PlayerUI := GetPlayerUI[Player]):
            Root := MakeMenuRoot()
            PlayerUI.AddWidget(Root, player_ui_slot{InputMode := ui_input_mode.All})
            PlayerUI.SetFocus(MenuButton)

    # メニューのボタンが押されたときに呼ぶ
    OpenDialog<public>(PlayerUI:player_ui):void =
        Menu.SetEnabled(false)                     # パッドのフォーカスがメニューへ移るのを防ぐ
        Blocker.SetVisibility(widget_visibility.Visible)
        Dialog.SetVisibility(widget_visibility.Visible)
        PlayerUI.SetFocus(CloseButton)                   # 開いたら目的のボタンへ直接フォーカス

    # ダイアログの閉じるボタンが押されたときに呼ぶ（OpenDialog の逆）
    CloseDialog<public>(PlayerUI:player_ui):void =
        Dialog.SetVisibility(widget_visibility.Collapsed)
        Blocker.SetVisibility(widget_visibility.Collapsed)
        Menu.SetEnabled(true)
        PlayerUI.SetFocus(MenuButton)                    # 閉じたらメニューのボタンへ戻す
```

メニュー・暗幕・ダイアログを1つのcanvasに入れて、ZOrderで層を分けています。ここではメニューが0、暗幕が50、ダイアログが100です。入力を受ける画面が1枚で済むので、開け閉めも前後の順番も、このcanvasの中だけで決められます。

暗幕は、全面に敷く半透明の`color_block`です。ただ、止められるのはマウスだけです。パッドのフォーカスは下のメニューへ移れてしまうので、ダイアログを出している間はメニューを`SetEnabled(false)`にしてあげます。

また、canvas自体はフォーカスできません。開け閉めのときは、目的のボタンへ直接`SetFocus`します。

### 2. 画面遷移・会話の行送りはWidgetを付け外ししない

ページや会話の各行、選択肢は、1つのWBPの中でVerseフィールドを使って出し分けます。会話の1行ごとにWidgetを作り直さなくても、フィールドの値を書き換えるだけで進められます。

表示中にもう一度「開く」が来た場合は、`AddWidget`せずに`SetFocus`を掛け直すだけで大丈夫です。

### 3. 表示切替の手段は対象で選ぶ

何を隠したいのかで、使う方法が変わります。

| 対象 | オススメの方法 |
|---|---|
| WBP内部の部品 | logicのVerseフィールド → View BindingでVisibility（[UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)） |
| Verse製widget（canvas / text_block等）の部品 | `SetVisibility(Visible / Collapsed)` |
| WBP全体（入力モードNoneのHUD） | `canvas.AddWidget` / `RemoveWidget`で出し入れ。表示状態は自前で保持 |
| WBP全体（入力モードAllのメニュー） | 付け外しせず、1枚の中でページを出し分け |

WBP全体は、`SetVisibility`ではなく、この表の方法で切り替えてください。Verse製widgetの層は、`SetVisibility`で切り替えられます。

### 4. 入力を奪わない割り込み表示は別Widget ＋高ZOrder ＋ InputMode None

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# 入力を奪わない割り込み表示（カットイン・通知）。毎回生成し、defer で外す
interrupt_view<public> := class:
    # 呼ぶ側: 表示したいときに spawn する。Seconds 後に自動で消える
    ShowFor<public>(Player:player, Content:widget, Seconds:float)<suspends>:void =
        if (PlayerUI := GetPlayerUI[Player]):
            Slot := player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None}
            PlayerUI.AddWidget(Content, Slot)
            defer:
                PlayerUI.RemoveWidget(Content)
            Sleep(Seconds)
```

カットインや通知のような、一瞬だけ出したい表示です。メインのHUDには混ぜず、`player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None}`で毎回作ります。消すのは`defer`にまかせています（[プレイヤー単位Widgetの基底クラス](PlayerWidgetLifecycle.md)の5）。

置き場所は、ミニマップなどのFortnite標準HUDと重ならない位置にしましょう。

### 5. 合成プレビューは層をZOrderで固定し、Visible / Collapsedだけ切り替える

たとえば、背景素材のプレビューをZOrder 10（全面アンカー）、フレームのプレビューを20、操作UIを100にします。あとは選んだものに応じて、各層のVisibilityだけを変えれば完成です。

### 6. セーフゾーンウィジェット

v43.00でUMGにセーフゾーンウィジェットが追加されました。コンソールやモバイルで、自作のUIを画面の安全な範囲に収めるための物です（リリースノート（v43.00））。画面の端に置くUIで使ってみてください。

## 関連
- [UMGのVerseフィールドとView Binding](UMGVerseFieldBinding.md)
- [UMGで押せない・ずれる・にじむ原因](UMGHitTestAndLayout.md)
- [プレイヤー単位Widgetの基底クラス](PlayerWidgetLifecycle.md)
