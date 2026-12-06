# 重ね表示と表示切替（メニュー・ダイアログ・割り込み表示）

> 要約: メニューの上にダイアログを出す、ページを切り替える、HUD 上に割り込み表示を出すときの構成。`ui_input_mode.All` の Widget は複数 `AddWidget` すると後から足した方しか表示されない、`AddWidget` / `RemoveWidget` のたびにカーソルが画面中央へ戻る、といった制約から、`player_ui` に何枚足すか・何で表示を切り替えるかの判断基準をまとめる。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（v43.00 の読み取りメモ。確かめた方法の記録が無い。項目ごとに印を付けた）

## 問題 / 背景
- 以下の 4 項目は未検証（v43.00 の読み取りメモで、実機やエディタで確かめた記録が無い）。
- `ui_input_mode.All` の Widget を `player_ui` に複数 `AddWidget` すると、**後から足した方しか表示されない**（メニューが消えてダイアログだけ残る）。
- `AddWidget` / `RemoveWidget` するたびに**マウスカーソルが画面中央へ戻る**（順序を入れ替えても同じ）。
- Verse の `widget.SetVisibility` は UMG の Widget Blueprint（WBP）に**効かないことがある**。2 枚の WBP を載せたまま SetVisibility で切り替えると「何も見えないのに入力だけ奪われる」状態になった。
- 同じ canvas 内で同じ ZOrder の子は描画順が混ざり、深い階層のカードがダイアログより手前に出る。

## 解決策

### 1. 入力モード All の画面は「1 枚の canvas（または 1 枚の WBP）」にまとめる
- メニュー・遮蔽・ダイアログを 1 つの canvas に入れ、ZOrder で層を明示的に分ける（例: メニュー 0 / 遮蔽 50 / ダイアログ 100）。
- 遮蔽は全面の半透明 `color_block`。ただし遮蔽は**マウスしか止めない**。パッドのフォーカスが下のメニューへ移らないよう、ダイアログ表示中は下のメニューを `SetEnabled(false)` にする。
- canvas 自体はフォーカスできない。開閉時は目的のボタンへ直接 `SetFocus` する。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# 1 枚の canvas にメニュー・遮蔽・ダイアログをまとめ、開閉する部品
menu_layers<public> := class:
    Menu<public>:canvas = canvas{}
    Blocker<public>:color_block = color_block{}
    Dialog<public>:canvas = canvas{}
    MenuButton<public>:button_regular = button_regular{}
    CloseButton<public>:button_regular = button_regular{}

    # 画面を作るとき 1 回だけ呼ぶ。ダイアログと遮蔽は最初は隠しておく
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
        Menu.SetEnabled(false)                     # パッドのフォーカス流出防止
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

### 2. 画面遷移・会話の行送りは Widget を付け外ししない
- ページ・会話の各行・選択肢は**1 つの WBP の中で Verse フィールドにより出し分ける**。Widget を作り直さない（カーソル中央リセットを避ける）。
- 表示中に再び「開く」が来たら、`AddWidget` せず `SetFocus` の掛け直しだけ行う。

### 3. 表示切替の手段は対象で選ぶ
| 対象 | 推奨手段 |
|---|---|
| WBP 内部の部品 | logic の Verse フィールド → View Binding で Visibility（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)） |
| Verse 製 widget（canvas / text_block 等）の部品 | `SetVisibility(Visible / Collapsed)` |
| WBP 全体（入力モード None の HUD） | `canvas.AddWidget` / `RemoveWidget` で出し入れ。表示状態は自前で保持 |
| WBP 全体（入力モード All のメニュー） | 付け外しせず、1 枚の中でページを出し分け |

要確認: WBP に対する `SetVisibility` は、「効かない」という観察と「効かないことがある」という観察があり、条件は特定されていない。一方で Verse 製 widget の層を `SetVisibility` で切り替えて合成プレビューを作る実装は動いている。WBP 全体を対象に SetVisibility を使うのは避ける。

### 4. 入力を奪わない割り込み表示は別 Widget ＋高 ZOrder ＋ InputMode None
- カットイン・通知はメイン HUD に同居させず、`player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None}` で毎回生成し、`defer` で外す（[PlayerWidgetLifecycle](PlayerWidgetLifecycle.md) の 5）。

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
- ミニマップなど Fortnite 標準 HUD と重なる位置は避ける。未検証（v43.00 の記録）: ZOrder が効くのは Verse UI 同士の範囲で、標準 HUD との前後は制御できない可能性がある。

### 5. 合成プレビューは層を ZOrder で固定し、Visible / Collapsed だけ切り替える
- 例: 背景素材プレビュー ZOrder 10（全面アンカー）、フレームプレビュー ZOrder 20、操作 UI ZOrder 100。選択に応じて各層の Visibility だけを変える。

### 6. セーフゾーンウィジェット
- v43.00 で UMG にセーフゾーンウィジェットが追加された（v42 までは無かった）。画面端に置く UI は採用を検討する。未検証: 使っていない。

## アンチパターン
- ダイアログを別の `AddWidget(…All)` で足す（メニューが消える）。
- 遮蔽 `color_block` だけでパッド入力も止まると思い込む。
- 会話の 1 行ごとに Widget を作り直す（毎回カーソルが中央へ飛ぶ）。
- 2 枚の WBP を常駐させて WBP 全体を SetVisibility で切り替える。

## 関連
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
