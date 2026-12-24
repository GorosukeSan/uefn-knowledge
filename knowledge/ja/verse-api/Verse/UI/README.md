# UI（モジュール直下の関数・値）
> 要約: メニューを操作するための入力アクション（タブを送る、戻る、使う、捨てるなど）と、それをまとめたMappingが入ったモジュールです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input/UI`

## 使いどころ
`ui_input_mode.All`で画面を出している間は、ジャンプのようなキャラクターの操作が届きません。その代わりに、ここのアクションを受け取って画面を動かします。

Mappingはデフォルトでは無効です。使いたいアクションが入っているMappingを`AddInputMapping`で有効にして、画面を閉じるときに外します。

## アクションとデフォルトのキー
Mapping名の下にあるアクションが、そのMappingで使える物です。

| Mapping | アクション | キーボード | パッド |
| --- | --- | --- | --- |
| `MenuNavigationMapping` | `NextTab` / `PreviousTab` | E / Q | 右ショルダー / 左ショルダー |
| | `NextPage` / `PreviousPage` | C / Z | 右トリガー / 左トリガー |
| | `Back` | Esc | Backボタン |
| `InventoryMenuMapping` | `Use` | F | フェイスボタン（上） |
| | `Inspect` | I | フェイスボタン（左） |
| | `Sort` | V | 右スティック押し込み |
| | `Drop` | X | 左スティック押し込み |
| `CraftingMenuMapping` | `Craft` | F | フェイスボタン（上） |
| | `Inspect` | I | フェイスボタン（左） |
| | `Favorite` | V | 右スティック押し込み |
| | `Scrap` | X | 左スティック押し込み |
| `MapMenuMapping` | `Track` | F | フェイスボタン（上） |
| | `PlaceMarker` | P | フェイスボタン（左） |
| | `Reset` | R | 左スティック押し込み |
| | `ToggleView` | V | 右スティック押し込み |
| | `ZoomIn` / `ZoomOut` | Z / X | 左トリガー / 右トリガー |

`TouchMapping`は指やマウスで押した位置を受け取るためのMappingで、`PointerSelect`・`PointerZoom`・`PointerRotate`が組になります。ほかのアクションが`logic`を渡すのに対し、この3つは`vector3`を渡します（[タッチ操作のUI](../../../uefn/03_UI_Presentation/TouchInputUI.md)）。

## 使い方
メニューを開いている間、E・Qでタブを送り、Escで閉じる例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

tab_menu := class:
    TabCount:int = 3
    var CurrentTab:int = 0

    # 画面を足した後に呼び、戻ってきたら画面を外す
    Run(Player:player)<suspends>:void =
        if (Input := GetPlayerInput[Player]):
            Input.AddInputMapping(MenuNavigationMapping)
            defer:
                Input.RemoveInputMapping(MenuNavigationMapping)
            race:
                WatchTab(Input, NextTab, 1)
                WatchTab(Input, PreviousTab, -1)
                Input.GetInputEvents(Back).BeginDetectEvent.Await()

    WatchTab(Input:player_input, Action:input_action(logic), Step:int)<suspends>:void =
        loop:
            Input.GetInputEvents(Action).BeginDetectEvent.Await()
            if (NewTab := Mod[CurrentTab + Step, TabCount]):
                set CurrentTab = NewTab
```

「1回押したら1つ進む」操作には`BeginDetectEvent`を使います。`TriggerActivationEvent`は、押したときと離したときの2回届くことがあり、タブが2つ進む原因になります。

2つの画面が同じMappingを使うときは、片方を閉じた時点で外すと、もう片方の操作が効かなくなります。その場合は、使っている画面の数を数えて、0になったときだけ外してください（[メニュー表示中の入力](../../../uefn/03_UI_Presentation/MenuInputMapping.md)）。

## 関連
- [player_input](../player_input/README.md)
- [ui_input_mode](../../UnrealEngine/ui_input_mode/README.md)
- [input_events](../input_events/README.md)
