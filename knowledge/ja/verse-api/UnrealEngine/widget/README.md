# widget

> 要約: 画面に出す部品すべての元になる型です。文字もボタンも並べる入れ物も、見せる・隠す、押せる・押せないの切り替えは、ここの関数で行います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 使いどころ
この型そのものは作れません。[text_block](../../Fortnite/text_block/README.md)や[canvas](../canvas/README.md)などを作って使います。「どんな部品でも受け取る関数」を書くときの引数の型にもなります。

## 使い方
次の例は、買い物の画面の一部です。コインが足りない間はボタンを押せなくして、理由を下に出します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# コインが足りない間は、買うボタンを押せなくして理由を出す
buy_panel := class:
    Price:int = 50

    BuyText<localizes>(Cost:int):message = "買う ({Cost})"
    ShortText<localizes>:message = "コインが足りない"

    BuyButton:button_loud = button_loud{}
    Notice:text_block = text_block{DefaultTextColor := NamedColors.Orange}

    Make():stack_box =
        BuyButton.SetText(BuyText(Price))
        Notice.SetText(ShortText)
        stack_box:
            Orientation := orientation.Vertical
            Slots := array:
                stack_box_slot{Widget := BuyButton}
                stack_box_slot{Widget := Notice}

    # 持っているコインが変わるたびに呼ぶ
    Refresh(Coins:int):void =
        CanBuy := logic{Coins >= Price}
        BuyButton.SetEnabled(CanBuy)
        # Hidden なら、消えてもボタンの位置が動かない
        Notice.SetVisibility(if (CanBuy?) then widget_visibility.Hidden else widget_visibility.Visible)
```

画面から外して足し直すのではなく、出したまま状態だけを変えます。`Refresh`を1つ作っておき、コインが変わるたびに呼ぶ形にすると、表示と中身がずれません。

## 隠し方の選び方
| 値 | 見えるか | 場所 |
| --- | --- | --- |
| `Visible` | 見える | 取る |
| `Hidden` | 見えない | 取ったまま |
| `Collapsed` | 見えない | 詰める |

出たり消えたりする一言は`Hidden`、使わない行を無くしたいときは`Collapsed`です。もう出さない部品は、隠すのではなく`RemoveWidget`で外します。

## 動きと注意点
### 読めるのは自分に設定した値だけ
親を隠すと中の部品も見えなくなりますが、子の`GetVisibility()`は`Visible`のままです。`IsEnabled()`も同じで、親を無効にしても子は`true`を返します。「今見えているか」を知りたいときは、`GetParentWidget[]`で親をたどって1つずつ調べます。

### コントローラーで選ばれているボタン
選ばれているボタンを`Collapsed`にすると、コントローラーでは操作できなくなります。隠す前に、残るボタンへ[SetFocus](../player_ui/README.md)してください。

### 親が取れないとき
`GetRootWidget[]`は、画面に足すまで失敗します。足した後は、何段入れ子でも一番外側の部品を返します。`GetParentWidget[]`は、その一番外側の部品と、`RemoveWidget`で外した部品に対しては失敗します。

入れ物を作るときに`Slots`へ書いた部品でも、`GetParentWidget[]`が失敗したことがあります（v44.00）。親をたどるつもりの部品は、`AddWidget`で足しておくと取れます。

## 宣言
```verse
# Base class for all UI elements drawn on the `player`'s screen.
widget<native><public> := class<abstract><unique><epic_internal>:
    # Shows or hides the `widget` without removing itself from the containing `player_ui`.
    # See `widget_visibility` for details.
    SetVisibility<native><public>(InVisibility:widget_visibility):void

    # Returns the current `widget_visibility` state.
    GetVisibility<native><public>():widget_visibility

    # Enables or disables whether the `player` can interact with this `widget`.
    SetEnabled<native><public>(InIsEnabled:logic):void

    # `true` if this `widget` can be modified interactively by the player.
    IsEnabled<native><public>():logic

    # Returns the `widget`'s parent `widget`.
    # Fails if no parent exists, such as if this `widget` is not in the `player_ui` or is itself the root `widget`.
    GetParentWidget<native><public>()<transacts><decides>:widget

    # Returns the `widget` that added this `widget` to the `player_ui`. The root `widget` will return itself.
    # Fails if this `widget` is not in the `player_ui`.
    GetRootWidget<native><public>()<transacts><decides>:widget
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetVisibility` | 見せるか隠すかを決める。 |
| `GetVisibility` | この部品に設定されている値を返す。親の状態は含まない。 |
| `SetEnabled` | 操作できるかどうかを決める。無効なボタンは灰色になる。 |
| `IsEnabled` | この部品が有効なら`true`を返す。親の状態は含まない。 |
| `GetParentWidget` | 入っている入れ物を返す。無ければ失敗する。 |
| `GetRootWidget` | 一番外側の部品を返す。画面に出ていなければ失敗する。 |

## 関連
- [player_ui](../player_ui/README.md)
- [重ね表示と遮蔽](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)
- [コントローラー操作](../../../uefn/03_UI_Presentation/GamepadFocusNavigation.md)
