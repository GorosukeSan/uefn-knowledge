# text_block

> 要約: 画面に文字を出す部品です。点数、残り時間、目標の表示など、Verseだけで作るHUDの文字はほとんどこれで足ります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 使いどころ
色、大きさ、影を自分で決めたい文字や、値に合わせて変え続ける文字に使います。決まった文を数秒出すだけなら、[hud_message_device](../hud_message_device/README.md)の方が少ない手間で済みます。

この型が自分で持っているのは影の設定だけです。文字、色、大きさ、折り返しは、継承元の[text_base](../../UnrealEngine/text_base/README.md)にあり、`text_block`からそのまま使えます。

## 使い方
`Default…`で始まるフィールドが作るときの値、`Set…`で始まる関数が作った後の変更です。次の例は、鍵を拾うたびに全員の表示を書き換え、そろったら文と色を変えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# 集めた鍵の数を全員の画面に出し、そろったら色を変える
key_mission_device := class(creative_device):
    @editable
    KeyTrigger:trigger_device = trigger_device{}

    @editable
    RequiredKeys:int = 3

    KeyText<localizes>(Found:int, Required:int):message = "鍵を集めよう {Found} / {Required}"
    OpenText<localizes>:message = "扉が開いた"

    var FoundKeys:int = 0
    var Labels:[player]text_block = map{}

    OnBegin<override>()<suspends>:void =
        KeyTrigger.TriggeredEvent.Subscribe(OnKeyFound)
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowLabel)
        GetPlayspace().PlayerRemovedEvent().Subscribe(ForgetLabel)
        for (Player : GetPlayspace().GetPlayers()):
            ShowLabel(Player)

    ShowLabel(Player:player):void =
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 36.0
            DefaultShadowColor := NamedColors.Black
            DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
            DefaultShadowOpacity := 0.8
        if:
            not Labels[Player]
            PlayerUI := GetPlayerUI[Player]
            set Labels[Player] = Label
        then:
            Refresh(Label)
            PlayerUI.AddWidget(PlaceOnScreen(Label))

    ForgetLabel(Leaver:player):void =
        if (not GetPlayspace().GetPlayers().Find[Leaver]):
            var Rest:[player]text_block = map{}
            for (Player -> Label : Labels, Player <> Leaver):
                if (set Rest[Player] = Label) {}
            set Labels = Rest

    OnKeyFound(MaybeAgent:?agent):void =
        set FoundKeys += 1
        for (Player : GetPlayspace().GetPlayers(), Label := Labels[Player]):
            Refresh(Label)

    Refresh(Label:text_block):void =
        if (FoundKeys >= RequiredKeys):
            Label.SetText(OpenText)
            Label.SetTextColor(NamedColors.Gold)
        else:
            Label.SetText(KeyText(FoundKeys, RequiredKeys))

    # 画面のどこに置くかは canvas で決める
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 0.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := 60.0}
                    SizeToContent := true
                    Widget := Content
```

文字の型は`string`ではなく`message`です。`<localizes>`を付けて宣言し、変わる部分は引数で渡します。

部品はプレイヤーごとに1つ作り、`Labels`に入れておきます。1つを全員で使い回すと、人によって違う文字を出せません。`ShowLabel`は後から来た人にも使うので、その時点の数を`Refresh`で入れてから画面に足しています。抜けた人の分は`ForgetLabel`で外します。残しておくと、同じ人が戻ってきたときに、文字が出ません。

## 動きと注意点
### 色は必ず指定する
何も指定しないと、文字は黒、大きさは32です。暗い場面では読めないので、`DefaultTextColor`は毎回書きます。

### 影は、ずれと不透明度の両方を入れる
影の不透明度はデフォルトが0です。色とずれを決めても、`DefaultShadowOpacity`を上げないと見えません。`DefaultShadowOffset`は`?vector2`なので`option{…}`で包みます。Xを増やすと右、Yを増やすと下にずれ、`SetShadowOffset(false)`で影を外せます。

### 右寄せと省略は部品任せにしない
v44.00では、幅600の枠に入れて`SetJustification(text_justification.Right)`にしても、文字は左に出たままでした。右に寄せるときは、入れる側のslotの`HorizontalAlignment`で寄せます。

`Ellipsis`も同じで、幅200の枠からはみ出す文字は「…」にならず、そのままはみ出しました。長い名前などは、渡す前に文字数を決めておくか、枠に余裕を持たせます。

### 文を差し替えると細長く折り返される
`AutoWrap`を付けた文字を`SetText`で長い文に替えると、前の短い文の幅で折り返されることがあります。slotの`HorizontalAlignment`を`Fill`にすると直ります（[理由](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)の11）。

## 宣言
```verse
# Text block widget. Displays text to the user.
text_block<native><public> := class<final>(text_base):
    # The direction the shadow is cast. Used only during initialization of the widget and not modified by SetShadowOffset.
    DefaultShadowOffset<native><public>:?(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The color of the shadow. Used only during initialization of the widget and not modified by SetShadowColor.
    DefaultShadowColor<native><public>:color = external {}

    # The opacity of the shadow. Used only during initialization of the widget and not modified by SetShadowOpacity.
    DefaultShadowOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # Sets the direction the shadow is cast.
    SetShadowOffset<native><public>(InShadowOffset:?(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the direction the shadow is cast.
    GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the color of the shadow.
    SetShadowColor<native><public>(InColor:color):void

    # Gets the color of the shadow.
    GetShadowColor<native><public>():color

    # Sets the opacity of the shadow.
    SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the opacity of the shadow.
    GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `DefaultShadowOffset` | 影をずらす量（px）。デフォルトは無し（`false`）。 |
| `DefaultShadowColor` | 影の色。デフォルトは黒。 |
| `DefaultShadowOpacity` | 影の不透明度（0.0〜1.0）。デフォルトは0.0で、見えない。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetShadowOffset` | 影をずらす量を変える。`false`で影を外す。 |
| `GetShadowOffset` | 今のずれを返す。影が無ければ`false`。 |
| `SetShadowColor` | 影の色を変える。 |
| `GetShadowColor` | 影の色を返す。 |
| `SetShadowOpacity` | 影の不透明度を変える。 |
| `GetShadowOpacity` | 影の不透明度を返す。 |

## 関連
- [得点HUDのサンプル](../../../uefn/06_Samples/ScoreHud.md)
- [canvas（表示する位置を決める）](../../UnrealEngine/canvas/README.md)
- [WBPを使わないUI](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
