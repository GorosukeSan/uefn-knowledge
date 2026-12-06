# プレイヤー単位 Widget の基底設計（表示・待機・自動クローズ）

> 要約: プレイヤーごとに UI を出し入れする仕組みを作るとき、最初に作る基底クラスの形。「外部から閉じられても待機が残らない」「退出・リスポーン・死亡で自動で閉じる」「HUD とメニューで入力モードを固定する」を基底で保証する。`Hide()` は必ず `HiddenEvent` を Signal し、ボタン待ちは `race` で HiddenEvent と並べて、race の外で Hide する。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（v43 digest の宣言と設計の整理。実行時の動きは未検証）

## 問題 / 背景
- UI の待機（ボタン待ち）を書くと、退出・リスポーン・ラウンド終了・強制テレポートなど**外部要因で閉じられた時に待機が残り続ける**事故が起きる。
- 機能ごとに `AddWidget` / `RemoveWidget` / 入力モード / フォーカスを書くと、二重表示・閉じ忘れ・入力を奪ったままになるバグが散在する。
- 自前の「表示中フラグ」と、実際の Widget の状態がずれる。

## 解決策

### 1. 基底は「Player・表示中 Widget・HiddenEvent」を持ち、Hide は必ず Signal する
- `Hide()` は、`GetPlayerUI[]` が失敗しても（退出済みでも）**必ず `HiddenEvent.Signal()`** する。待機側はこのイベントで抜ける。
- 二重表示の判定は、自前フラグではなく「表示中 Widget を保持しているか」（option やプレイヤー→Widget の map）で行う。

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 派生クラスは CreateWidget だけを実装する。呼び出し側: 機能の開始・終了処理から Show() / Hide() を呼ぶ
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                # 表示中の再 Show はフォーカス掛け直しのみ
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()                    # PlayerUI が取れなくても必ず通知
```
（型チェック済み・v44.00）

未検証: 上のコードは、複数の実装を合成した最小形。`SetFocus` を呼ぶタイミングは [GamepadFocusNavigation](GamepadFocusNavigation.md) 参照（`AddWidget` 直後ではなく、表示後に呼ぶ自作の `OnShown` 相当の処理の後が確実）。

### 2. 入力モードは派生 2 種で固定する
- 表示だけの HUD: `ui_input_mode.None`（移動・カメラ操作を奪わない）。
- 操作用メニュー: `ui_input_mode.All` ＋ 表示後に `SetFocus`。初回の `SetFocus` は派生側（または呼び出し側）が表示後に行う。節1 のサンプルの `SetFocus` は、再 Show の掛け直しだけ。
- 機能側は「HUD 派生」か「メニュー派生」を選び、`CreateWidget` だけ書く。入力モードを機能ごとに指定させない。

### 3. ボタン待ちは race で HiddenEvent と並べ、値を返させて race の外で Hide する
- race の分岐の中で `Hide()` すると、HiddenEvent 側の分岐が先に完了して、後続処理が打ち切られる。

```verse
# NG: race の分岐の中で Hide() すると、HiddenEvent 側の分岐が先に完了して後続が打ち切られる
Choice := race:
    block:
        HiddenEvent.Await()
        0
    block:
        OkButton.OnClick().Await()
        Hide()
        1
```

- 分岐に値を返させ、**race を抜けてから** Hide → 次の画面へ進む。閉じる前に必要な通知は、Hide より先に Signal する。

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 呼び出し側: suspends の文脈で RunDialog() を呼び、戻り値（0 = 閉じられた / 1 = OK / 2 = キャンセル）で次の画面を決める
dialog_demo := class:
    OkButton:button_regular = button_regular{}
    CancelButton:button_regular = button_regular{}
    HiddenEvent:event() = event(){}

    Hide():void =
        HiddenEvent.Signal()

    RunDialog()<suspends>:int =
        Choice := race:
            block:
                HiddenEvent.Await()
                0
            block:
                OkButton.OnClick().Await()
                1
            block:
                CancelButton.OnClick().Await()
                2
        Hide()        # race の外で閉じる
        Choice
```
（型チェック済み・v44.00）

### 4. 管理 component がプレイヤー→Widget の map を持ち、外部要因で自動クローズ
- `[player]player_widget_base` を持つ抽象 component が show/hide イベントを受け、`CreateWidget(Player)` だけを派生に任せる。
- 自動で閉じる契機: プレイヤー退出（`PlayerRemovedEvent`）、リスポーン、強制テレポート、キャラクター死亡、ラウンド終了（全閉じ）。
- 全閉じは、playspace のプレイヤー一覧ではなく **map のキーを回す**（退出済みプレイヤーの分も外れる）。
- 継続表示すべき HUD だけ、「リスポーン後も残す」フラグを override して残す。
- 閉じた後は、widget 側の後始末の関数（自作の `OnRemoved`。Epic のイベントではない）を呼び、ボタンの Subscribe を解除する（購読の残留を防ぐ）。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/UI }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 基底クラス: 1 の player_widget_base と同じ形
player_widget_base := class<abstract>:
    Player:player
    HiddenEvent:event() = event(){}
    InputMode:ui_input_mode = ui_input_mode.None
    var Current:?widget = false

    CreateWidget():widget

    Show():void =
        if (PlayerUI := GetPlayerUI[Player]):
            if (W := Current?):
                if (InputMode = ui_input_mode.All):
                    PlayerUI.SetFocus(W)
            else:
                W := CreateWidget()
                PlayerUI.AddWidget(W, player_ui_slot{InputMode := InputMode})
                set Current = option{W}

    Hide():void =
        if (PlayerUI := GetPlayerUI[Player], W := Current?):
            PlayerUI.RemoveWidget(W)
        set Current = false
        HiddenEvent.Signal()

# 派生クラスは CreateWidget だけを実装する
simple_hud_widget := class<final>(player_widget_base):
    CreateWidget<override>():widget = canvas{}

# 置き場所: 1 つの entity に付ける。ほかの機能が Open / Close / CloseAll を呼ぶ
widget_manager_component<public> := class<final_super>(component):
    var Widgets:[player]simple_hud_widget = map{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Playspace.PlayerRemovedEvent().Subscribe(OnPlayerRemoved)

    Open<public>(Player:player):void =
        if (not Widgets[Player]):
            Widget := simple_hud_widget{Player := Player}
            Widget.Show()
            if (set Widgets[Player] = Widget) {}

    Close<public>(Player:player):void =
        if (Widget := Widgets[Player]):
            Widget.Hide()
        var Rest:[player]simple_hud_widget = map{}
        for (Key -> Value : Widgets, Key <> Player):
            if (set Rest[Key] = Value) {}
        set Widgets = Rest

    # playspace のプレイヤー一覧ではなく map のキーを回すので、退出済みのプレイヤーの分も閉じる
    CloseAll<public>():void =
        for (Player -> Widget : Widgets):
            Widget.Hide()
        set Widgets = map{}

    # 退出での自動クローズ。リスポーン・死亡・ラウンド終了などの契機でも、同じように Close を呼ぶ
    OnPlayerRemoved(Player:player):void =
        Close(Player)
```

### 5. 生存期間は run 関数の race と defer で縛る
- 内部の実行関数を `race: Run() / HiddenEvent.Await() / 死亡待ち` で回し、どれで終わっても `Hide` する。
- 割り込み表示（カットインなど）は、毎回生成し、`RemoveWidget` を `defer` に置く。ラウンド終了で race が打ち切られても残らず、途中参加・退出の後始末も不要になる。

```verse
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/UI }

# 呼び出し側: 演出の開始処理（suspends の文脈）から ShowCutIn(Player) を呼ぶ
ShowCutIn(Player:player)<suspends>:void =
    if (PlayerUI := GetPlayerUI[Player]):
        W := canvas{}
        PlayerUI.AddWidget(W, player_ui_slot{ZOrder := 1000, InputMode := ui_input_mode.None})
        defer:
            PlayerUI.RemoveWidget(W)
        Sleep(2.0)
```
（型チェック済み・v44.00）

### 6. 開いている UI 数を基底で数える
- 新規作成時だけ +1、実際に外した時だけ −1（表示中の再 Show はフォーカス掛け直しなので数えない）。
- 「他の UI が 0 のときだけメイン HUD の入口ボタンを出す」などの条件に使う。

## アンチパターン
- race の分岐の中で Hide して、後続の処理が消える。
- `Hide()` の先頭で `GetPlayerUI[]` に失敗したら return して、HiddenEvent を Signal しない（待機がリーク）。
- 二重表示チェックを、独立した bool フラグで行う。
- 「倒されたら閉じる」を、表示中の UI ごとに毎フレーム `IsActive[]` を確かめるループで作る（同時に開く人数ぶんの 30 Hz ループになる）。`EliminatedEvent()` / 退出 / 状態変化のイベントを race で待つ（5）。未検証（負荷差はコード読みからの見積もり）。
- 上位 Manager から `Controllers[P].HudWidget.Panel.UpdateX(...)` のように UI の内部構造を直接たどる（UI 構造を変えると各所が壊れる）。controller のメソッドかイベントに寄せる（[PresentationDecoupling](PresentationDecoupling.md)）。

## 関連
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [MenuInputMapping](MenuInputMapping.md)
- [PresentationDecoupling](PresentationDecoupling.md)
- [FortniteHUDControl](FortniteHUDControl.md)
