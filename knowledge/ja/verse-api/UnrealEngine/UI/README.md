# UI（モジュール直下の関数・値）
> 要約: Verseで画面を組み立てるためのモジュールです。`canvas`や`button`などの部品のほかに、画面を取り出す`GetPlayerUI`、配置を作る`MakeCanvasSlot`、`vector2`の計算がここに入っています。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 必要な物の選び方
| やりたいこと | 使う物 |
| --- | --- |
| プレイヤーの画面に出す・消す | `GetPlayerUI`で取った[player_ui](../player_ui/README.md) |
| 好きな位置に置く | [canvas](../canvas/README.md)と[MakeCanvasSlot](MakeCanvasSlot.md) |
| 縦や横に並べる | [stack_box](../stack_box/README.md) |
| 重ねる | [overlay](../overlay/README.md) |
| 文字、決まった見た目のボタン | `/Fortnite.com/UI`の[text_block](../../Fortnite/text_block/README.md)、`button_loud`など |

文字とボタンの見た目は`/Fortnite.com/UI`にあるので、画面を作るファイルでは、ほとんどの場合2つとも`using`します。

## 使い方
途中参加の人も含めて、全員の画面に開始までの秒数を出し、0になったら消す例です。流れはどの画面でも同じです。

1. `GetPlayerUI[Player]`で、その人の画面を取る
2. 部品を作って`canvas`などに入れ、いちばん外側の物を`AddWidget`する
3. 中身は`SetText`のような`Set…`の関数で変える
4. 足したのと同じ部品を`RemoveWidget`で外す

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

StartText<localizes>(Seconds:int):message = "開始まで {Seconds} 秒"

start_countdown_device := class(creative_device):

    var SecondsLeft:int = 10

    OnBegin<override>()<suspends>:void =
        GetPlayspace().PlayerAddedEvent().Subscribe(OnPlayerAdded)
        for (Player : GetPlayspace().GetPlayers()):
            OnPlayerAdded(Player)
        loop:
            Sleep(1.0)
            set SecondsLeft -= 1
            if (SecondsLeft <= 0):
                break

    OnPlayerAdded(Player:player):void =
        if (SecondsLeft > 0, PlayerUI := GetPlayerUI[Player]):
            spawn{ShowCountdown(PlayerUI)}

    ShowCountdown(PlayerUI:player_ui)<suspends>:void =
        # 部品は1人に1つずつ作る
        Label := text_block{DefaultTextColor := NamedColors.White}
        Backdrop := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
        Panel := overlay:
            Slots := array:
                overlay_slot:
                    HorizontalAlignment := horizontal_alignment.Fill
                    VerticalAlignment := vertical_alignment.Fill
                    Widget := Backdrop
                overlay_slot:
                    Padding := margin{Left := 24.0, Top := 12.0, Right := 24.0, Bottom := 12.0}
                    Widget := Label
        PanelSlot := MakeCanvasSlot(Panel, vector2{X := 40.0, Y := 40.0})
        Screen := canvas{Slots := array{PanelSlot}}
        PlayerUI.AddWidget(Screen)
        # 0になってループを抜けたら、足した物を外す
        defer:
            PlayerUI.RemoveWidget(Screen)
        loop:
            if (SecondsLeft <= 0):
                break
            Label.SetText(StartText(SecondsLeft))
            Sleep(0.1)
```

`GetPlayerUI[Player]`は、その人に結びつく画面が無いと失敗します。出せなかった人を飛ばしてよい表示なら、上のように`if`で受けるだけで足ります。

ボタンを押してもらう画面は、出すときに`player_ui_slot`も渡します。例は[player_ui](../player_ui/README.md)にあります。

## 出ない・ずれるときに見る所
| 困ったこと | よくある原因と直し方 |
| --- | --- |
| 文字が見えない | 何も書かないと黒い文字になる。`DefaultTextColor`を書く（[text_block](../../Fortnite/text_block/README.md)） |
| 絵や四角が小さい | 大きさを書かないと32×32になる。`DefaultDesiredSize`を書く（[texture_block](../texture_block/README.md)） |
| 文字の背景が広がらない | 背景のスロットの横と縦を`Fill`にする（[overlay](../overlay/README.md)） |
| `canvas_slot`に書いた幅と高さが効かない | `SizeToContent := false`にする（[canvas_slot](../canvas_slot/README.md)） |
| 中央や右端に置いたのにずれる | `Anchors`だけでなく`Alignment`も合わせる（[canvas_slot](../canvas_slot/README.md)） |
| 一覧の左端や右端がそろわない | スロットの整列は、省くと中央になる。`Left`や`Fill`を書く（[stack_box_slot](../stack_box_slot/README.md)） |
| `SetText`の後に細く折り返される | スロットの`HorizontalAlignment`を`Fill`にする（[text_block](../../Fortnite/text_block/README.md)） |
| ボタンが押せない | `InputMode`を`All`にする（[player_ui_slot](../player_ui_slot/README.md)） |
| コントローラーで選べない | 出した後に、中のボタンを`SetFocus`する（[player_ui](../player_ui/README.md)） |
| ほかの画面の裏に隠れる | `player_ui_slot`の`ZOrder`を大きくする |
| 消えない | 足したのとは別の部品を`RemoveWidget`に渡していないか見る（[player_ui](../player_ui/README.md)） |
| 人によって違う内容を出せない | 部品を使い回さず、1人に1つずつ作る |

## 動きと注意点
### vector2の計算
`+`、`-`、`*`、`/`は成分ごとの計算です。`Lerp`の割合は0〜1に制限されないので、2を渡すと行き先を通り過ぎ、-1を渡すと反対側へ出ます。動きの割合を渡すときは、先に`Clamp`しておきます。

`V / 0.0`は失敗せず、成分が`Inf`になります。計算した値で割る場合は、割る前に0でないことを確かめてください。

`ReflectVector[]`は、面の向き（`SurfaceNormal`）の長さが0だと失敗します。長さは1でなくても構いません。`(0, 2)`を渡しても、`(0, 1)`と同じ結果でした（v44.00）。

### 小数から整数へ直すとき
`ToVector2i[]`は小数を0の方へ切り捨てます。2.7は2、-2.7は-2です。`NaN`なら失敗として扱えますが、`int`に収まらない大きな値（1e30）では失敗にならず、`ErrRuntime_IntegerBoundsExceeded`でセッションが止まりました（v44.00）。計算で出した値は、`Clamp`で範囲に収めてから渡します。

### 同じ値かを調べるとき
マス目の番号のような`vector2i`は`Equals[A, B]`で比べられます。小数の`vector2`は`IsAlmostEqual[A, B, 0.01]`のように、許す差を渡して比べます。差がちょうど許した値のときも成功します。

### エラー3518
同じファイルで`/UnrealEngine.com/Temporary/SpatialMath`も`using`すると、`Lerp`や`+`がどちらの物か決まらず、エラー3518になります（[直し方](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)の8）。

## 宣言
```verse
# Returns the `player_ui` associated with `Player`.
# Fails if there is no `player_ui` associated with `Player`.
GetPlayerUI<native><public>(Player:player)<transacts><decides>:player_ui

# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot

@available {MinUploadedAtFNVersion := 4400}
# Returns the Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)Distance<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the squared Euclidean distance between `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DistanceSquared<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:float = external {}

@available {MinUploadedAtFNVersion := 4400}
# Returns the dot product of `V1` and `V2`.
(/UnrealEngine.com/Temporary/UI:)DotProduct<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:int = external {}

@available {MinUploadedAtFNVersion := 4400}
# Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expects that all arguments are finite.
# Returns `From*(1 - Parameter) + To*Parameter`.
(/UnrealEngine.com/Temporary/UI:)Lerp<public>(From:(/UnrealEngine.com/Temporary/UI:)vector2, To:(/UnrealEngine.com/Temporary/UI:)vector2, Parameter:float)<reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`.
# Fails if `not SurfaceNormal.MakeUnitVector[]`.
(/UnrealEngine.com/Temporary/UI:)ReflectVector<public>(Direction:(/UnrealEngine.com/Temporary/UI:)vector2, SurfaceNormal:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other.
(/UnrealEngine.com/Temporary/UI:)IsAlmostEqual<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2, V2:(/UnrealEngine.com/Temporary/UI:)vector2, AbsoluteTolerance:float)<computes><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` that is component-wise equal to `V1` and `V2`.
# Fails if any component of `V1` does not equal the corresponding component of `V2`.
(/UnrealEngine.com/Temporary/UI:)Equals<public>(V1:(/UnrealEngine.com/Temporary/UI:)vector2i, V2:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><decides><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by converting the components of `V` to `float`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<transacts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<reads>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `string` representation of `V`.
(/UnrealEngine.com/Temporary/UI:)ToString<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:string = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise addition of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'+'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise subtraction of `Right` from `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'-'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:int)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by dividing the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise division of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'/'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by inverting the signs of `Operand`.
(/UnrealEngine.com/Temporary/UI:)prefix'-'<public>(Operand:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes><predicts>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetPlayerUI` | プレイヤーの画面（`player_ui`）を返す。無ければ失敗する。 |
| [MakeCanvasSlot](MakeCanvasSlot.md) | 位置と大きさから`canvas_slot`を作る。 |
| `Distance`、`DistanceSquared` | 2点の距離、距離の2乗。遠い近いを比べるだけなら2乗の方で足りる。 |
| `DotProduct` | 内積。`vector2i`どうしなら`int`で返る。 |
| `Lerp` | 2つの値の間を割合で求める。0〜1の外も計算する。 |
| `ReflectVector` | 面で跳ね返った方向を返す。面の向きの長さが0なら失敗する。 |
| `IsAlmostEqual` | 2成分とも、差が許した値以内なら成功する。 |
| `Equals` | 2つの`vector2i`が同じなら成功し、その値を返す。 |
| `ToVector2` | `vector2i`を小数の`vector2`に直す。 |
| `ToVector2i` | 0の方へ切り捨てて`vector2i`に直す。`NaN`なら失敗する。 |
| `ToString` | ログに出すための文字列にする。`{x=3.000000,y=4.000000}`の形。 |

## 関連
- [player_ui（出し方と消し方）](../player_ui/README.md)
- [vector2](../vector2/README.md)
- [VerseだけでUIを作る](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
