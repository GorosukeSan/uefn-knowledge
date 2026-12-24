# player_input.AddInputMapping

> 要約: 入力マッピングを有効にして、その中の操作のイベントが届くようにする関数。メニューを開いている間だけ、専用のキー操作を使うときに呼びます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Input`

## 使いどころ
メニューのタブ送り、持ち物の画面、地図など、ふだんは使わない操作を一時的に使えるようにします。キャラクターの操作は最初から有効なので、`Jump`などを受け取るだけなら呼ばなくて構いません。

| マッピング（`/Verse.org/Input/UI`） | 入っている操作 |
| --- | --- |
| `MenuNavigationMapping` | `NextTab`、`PreviousTab`、`NextPage`、`PreviousPage`、`Back` |
| `InventoryMenuMapping` | `Use`、`Inspect`、`Sort`、`Drop` |
| `CraftingMenuMapping` | `Craft`、`Inspect`、`Favorite`、`Scrap`など |
| `MapMenuMapping` | `Track`、`PlaceMarker`、`Reset`、`ZoomIn`、`ZoomOut`など |
| `TouchMapping` | `PointerSelect`、`PointerZoom`、`PointerRotate` |

## 使い方
ボタンでメニューを開き、EとQでページを送り、Escで閉じるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

menu_command := enum:
    Next
    Previous
    Close

page_menu_device := class(creative_device):

    @editable
    OpenButton:button_device = button_device{}

    PageCount:int = 3

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := OpenButton.InteractedWithEvent.Await()
            if (Player := player[Agent], Input := GetPlayerInput[Player]):
                RunMenu(Input)

    RunMenu(Input:player_input)<suspends>:void =
        Input.AddInputMapping(MenuNavigationMapping)
        defer:
            Input.RemoveInputMapping(MenuNavigationMapping)
        var Page:int = 1
        loop:
            Print("{Page}ページ目")
            case (AwaitCommand(Input)):
                menu_command.Next => set Page = Min(Page + 1, PageCount)
                menu_command.Previous => set Page = Max(Page - 1, 1)
                menu_command.Close => break

    AwaitCommand(Input:player_input)<suspends>:menu_command =
        race:
            block:
                Input.GetInputEvents(NextTab).BeginDetectEvent.Await()
                menu_command.Next
            block:
                Input.GetInputEvents(PreviousTab).BeginDetectEvent.Await()
                menu_command.Previous
            block:
                Input.GetInputEvents(Back).BeginDetectEvent.Await()
                menu_command.Close
```

`AddInputMapping`のすぐ次の行に、`defer`で`RemoveInputMapping`を書いています。「戻る」で閉じても、`race`などで外から止められても、必ず外れます。

外し忘れると、メニューを閉じたあともEキーやEscキーがメニューの操作に取られ、インタラクトやフォートナイトのメニューが使えなくなります（v43.10）。

## 動きと注意点
- 同じマッピングを2つの画面で使うと、先に閉じた画面の`RemoveInputMapping`で、もう片方も効かなくなります。使っている数を数えて、0になったときだけ外します（[書き方の例](../../../uefn/03_UI_Presentation/MenuInputMapping.md)）。
- ループの中で毎回呼ばないでください。有効にするのは開いたときの1回です。
- Escはフォートナイトのメニューに取られて、`Back`が届かないことがあります。画面の中にも閉じるボタンを置いておくと安心です。

## 宣言
```verse
# Adds the given input_mapping to the player, enabling the input_actions within it to be processed and execute events.
AddInputMapping<native><public>(InputMapping:input_mapping):void

# Removes the given input_mapping from the player, which will disable the input_actions within it from being processed and prevent them from executing events.
RemoveInputMapping<native><public>(InputMapping:input_mapping):void
```

## 関連
- [player_input](README.md)
- [learn: メニュー用の操作](https://learn.gorosuke.net/input-camera/input/ui-mapping/)
