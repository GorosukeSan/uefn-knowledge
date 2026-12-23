# WBP を使わない UI（Verse だけで組む）

> 要約: Widget Blueprintを作らずに、VerseだけでHUDやデバッグパネルを出したい、vector2の計算が急に3518になった、というときの方法をまとめます。
> 対象: UEFN v44.00 ／ 確かさ: 項目ごとに違う。節 1・2・4 のサンプルは型チェックまで、節 6 は片側だけ確認、節 7 は未検証、節 8（vector2）はビルドで確認、節 9・10 は未検証（公開情報）、節 11 は確認済み（v44.10）、その他は公式ドキュメント（digest の宣言）

## どんなときに使うのか

WBPはMCPで作ろうとすると制約が多く（[UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)）、デバッグUIを量産するには重いです。そんなときは、Verseの`canvas` / `text_block` / `button_loud`などだけで組む方法があります。

### 1. canvasにcanvas_slotを1つずつ足す

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# HUD を 1 つだけ表示する component。出す前に必ず前のを外し、シミュレーション終了でも外す
hud_component<public> := class<final_super>(component):
    var ShownUI:?player_ui = false
    var ShownRoot:?canvas = false

    MakeSlot(Widget:widget, X:float, Y:float):canvas_slot =
        canvas_slot:
            Anchors := anchors{Minimum := vector2{X := X, Y := Y}, Maximum := vector2{X := X, Y := Y}}
            Alignment := vector2{X := 0.5, Y := 0.5}
            SizeToContent := true
            Widget := Widget

    # 呼ぶ側: HUD を出したいときのイベントのハンドラなど。Label は呼び出し側が作った text_block
    Show<public>(Player:player, Label:text_block):void =
        Hide()   # 先頭で必ず外す（呼ぶたびに重複表示しない）
        if (PlayerUI := GetPlayerUI[Player]):
            Root := canvas{}
            Root.AddWidget(MakeSlot(Label, 0.5, 0.1))
            PlayerUI.AddWidget(Root)
            set ShownUI = option{PlayerUI}
            set ShownRoot = option{Root}

    Hide<public>():void =
        if (PlayerUI := ShownUI?, Root := ShownRoot?):
            PlayerUI.RemoveWidget(Root)
        set ShownUI = false
        set ShownRoot = false

    OnEndSimulation<override>():void =
        Hide()
        (super:)OnEndSimulation()
```

`GetPlayerUI[Player]`に`canvas{}`を`AddWidget`して、HUDを出すcomponentです。canvasの中身は配列リテラルでまとめて渡さず、`Root.AddWidget(canvas_slot{...})`で1つずつ追加してください。まとめて並べると、後から差し替えるのに困ります。

画面の比率の位置に中央揃えで置くなら、MakeSlotのように、アンカーをMin = Max = (X, Y)、`Alignment = (0.5, 0.5)`、`SizeToContent = true`にします。

表示中の`player_ui` / `canvas` / 部品はoptionで持っておきます。`Show`の先頭と`OnEndSimulation`で必ず`Hide()`を呼べば、何度呼んでも表示が重複しません。

### 2. ボタンはSubscribeし、外したら解除する

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

# ボタンを Subscribe し、外したら解除する component
button_example_component<public> := class<final_super>(component):
    var Subscription:?cancelable = false

    # 呼ぶ側: 画面を出すとき。Button は呼び出し側が作った button_loud
    Attach<public>(Button:button_loud):void =
        Detach()
        Handle := Button.OnClick().Subscribe(OnClicked)
        set Subscription = option{Handle}

    # 呼ぶ側: 画面を外すとき（自作の後始末の関数など）
    Detach<public>():void =
        if (Handle := Subscription?):
            Handle.Cancel()
        set Subscription = false

    OnClicked(Message:widget_message):void =
        Print("clicked")

    OnEndSimulation<override>():void =
        Detach()
        (super:)OnEndSimulation()
```

`button_loud.OnClick().Subscribe(Handler)`の戻り値は持っておいて、Widgetを外したときに`Cancel()`してください。戻り値を捨てると、外した後もハンドラが動きます。例のDetachは自作の後始末の関数で、Epicのイベントではありません。

### 3. デバッグパネルはVerse UIで量産する

インタラクト対象のメッシュと同じentityにパネルのcomponentを置くと、押しても閉じずに連続で操作できます。項目の一覧は子entityのcomponentから自動で作れば、配列への登録が要らず、MCPからも追加できます。

ラウンドスキップのようなデバッグ操作は、状態を直接書き換えず、本番と同じ終了の経路を通してください。公開前には、フラグかentityごとの削除で外します。

### 4. @editableでWidgetを選ばせる「referencerクラス」

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/UI }

widget_referencer<public> := class<concrete>:
    Widget<public>:widget = canvas{}

# WBP ごとにサブクラスで上書きする（ここでは canvas で代用。実際は W_PopupA{} のような WBP を返す）
popup_a_referencer<public> := class<concrete>(widget_referencer):
    Widget<override>:widget = canvas{}

popup_component<public> := class<final_super>(component):
    @editable
    Popup<public>:concrete_subtype(widget_referencer) = widget_referencer

    # 表示するとき（OnBeginSimulation やイベントのハンドラから）に呼ぶ
    MakePopup<public>():widget = Popup{}.Widget
```

`widget`型は`@editable`にできません。そこで、Widgetを返すだけの具象クラスを作って、WBPごとにサブクラスで上書きします。`@editable`には`concrete_subtype(...)`を置き、実行時にインスタンス化して取り出します。

「エディタでWBPを選びたい」だけなら、`concrete_subtype(widget)`を直接`@editable`にする形でも使えます。

### 5. 画像を出す部品の注意

Verse UIの`texture_block`は画像が必須なので、アイコンがあるときだけ生成します。`/Verse.org/Assets`などのテクスチャはハードコードせず、`?texture`の`@editable`にしましょう。internalフォルダの画像はVerseから参照できず、ビルドが通りません。

アイテムのprefabをワールドに出さずに一時的に生成して、`icon_component` / `rarity_component` / `description_component`を読んで表示する案もあります。ただ、シーン外のentityから読めるかは、まだ確認していません。

### 6. 自作のボタン（カードなど）はHighlightを自分で見せる

`/UnrealEngine.com/Temporary/UI`の`button`は、`button_slot`にoverlayなどを入れて、中身を自由に作れます。ただ、これで作ったカードは`button_regular`などと違って、マウスが乗ってもパッドのフォーカスが来ても見た目が変わりません。どれが選ばれているのか分からなくなります。

そこで、`button.HighlightEvent()` / `UnhighlightEvent()`を待って、枠の色や地の濃さを変えます。枠の色は、後ろに1枚大きい`color_block`を敷いて変えられます。表示が消えたら待ちを終えるように、`race`で閉じた知らせと並べてください。

カード1枚の大きさは、地の`color_block`に`DefaultDesiredSize`を入れて固定にしておきましょう。あとで当たりの範囲を計算できます。`text_base`の`DefaultTextColor` / `DefaultTextSize`は`SetTextColor` / `SetTextSize`で変えられるので、見出しやタイマーの色と大きさは1か所（テーマ）に集めて渡します。2行のHUDにしたいときは、`<localizes>`の文字列で`\n`の改行が使えます。

### 7. Virtual Pointer（TouchMapping）とUIをつなぐ

ここはv43.00の内容で、一部しか確かめていません。
`TouchMapping`を`AddInputMapping`すると、`PointerSelect`（`input_action(vector3)`）が届きます。位置が届くのは、押しているあいだだけです（`BeginDetectEvent` → `DetectionOngoingEvent` → `EndDetectEvent`）。押していないときの位置（ホバー）は取れません。

値はviewportの座標で、画面の大きさを取るAPIはありません。`Player.DeprojectViewportToWorld(位置)`の光線の向きと、視点の向き（`fort_character`の視点の前）の差から、画面の割合に直せます。前・左・上の軸に分けて、次の式で計算します。

- `横 = 0.5 - 0.5 × (左の成分 / 前の成分) / tan(水平の画角/2)`
- `縦 = 0.5 - 0.5 × (上の成分 / 前の成分) / tan(垂直の画角/2)`（16:9なら垂直のtanは水平の9/16）

画面の割合が分かれば、固定の大きさで並べたカードのどれを押したかを計算で当てられます。押した側を沈めたり、影を濃くしたりする「押し込み」の表現ができます。マウスのハイライトと食い違うときは、押しているあいだだけ押し込みを優先してください。

メニュー（`ui_input_mode.All`）を出しているあいだにも`PointerSelect`が届くかは、確認していません。届かなくても、ボタンがふだんどおり押せるように作っておきましょう。

### 8. vector2は`/UnrealEngine.com/Temporary/UI`の型。SpatialMathと両方usingしない

`vector2` / `vector2i`の実体は、v44.00で`/UnrealEngine.com/Temporary/UI`に移りました。`/UnrealEngine.com/Temporary/SpatialMath`の`vector2`は、その別名です。UIのファイルは、`using { /UnrealEngine.com/Temporary/UI }`だけでvector2を作れます。

```verse
# NG: UI と Temporary/SpatialMath を両方 using して Lerp を呼ぶと、UEFN の BuildAll で 3518（overload が 2 つ当たる）
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }

HalfWayBad(A:vector2, B:vector2):vector2 =
    Lerp(A, B, 0.5)
```

困るのは、関数と演算子が両方のモジュールに定義されていることです。そのため、1つのファイルで両方をusingすると、vector2 / vector2iを引数に取る`Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` / `ToVector2i` `IsAlmostEqual` `Equals`、`+` `-` `*` `/`、単項`-`が、すべて3518（overloadが2つ当たる）になります。

`vector2{X := …}`で作るだけ、`.X` / `.Y`を読むだけ、vector3版の関数を使うだけなら問題ありません。節1のMakeSlotのように、アンカーやAlignmentを作るだけのコードはそのまま通ります。

```verse
using { /UnrealEngine.com/Temporary/UI }
# using { /UnrealEngine.com/Temporary/SpatialMath }   # 同じファイルで併用しない

HalfWay(A:vector2, B:vector2):vector2 =
    (/UnrealEngine.com/Temporary/UI:)Lerp(A, B, 0.5)   # 併用せざるを得ないときは修飾する
```

直し方は2つです。

1. UIのファイルから`Temporary/SpatialMath`のusingを外します（vector3の計算が要る処理は別のファイルへ移します）
2. `(/UnrealEngine.com/Temporary/UI:)Distance(A, B)`のように修飾します

型チェックが通っても、最後はUEFNのBuildAllで確かめてください。なお、`Temporary/SpatialMath`自体はv44.00のリリースノートで非推奨とされていて、45.00から警告が出ると告知されています。3Dの計算は`/Verse.org/SpatialMath`に移していきましょう。

### 9. 部品はプレイヤーごとに作り、mapで持つ

これは2023年の公開情報がもとです。1つの`text_block`を全員のUIで使い回すと、最後に足した人の画面にだけ残って、前の人の画面からは消えました。変数1つに作り直して代入する形でも、`SetText`が効くのは最後に作った1個だけです。1人で試すと気付かないので、2人以上で確かめてください。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

# プレイヤーごとの部品を持つ
score_hud := class:
    var Labels<private>:[player]text_block = map{}

    Add(Player:player):void =
        Label := text_block{}
        if (PlayerUI := GetPlayerUI[Player], set Labels[Player] = Label):
            PlayerUI.AddWidget(Label)

    SetFor(Player:player, Text:message):void =
        if (Label := Labels[Player]):
            Label.SetText(Text)

    # 退出した人の行を消す
    Forget(Player:player):void =
        var Kept:[player]text_block = map{}
        for (Key->Value : Labels, Key <> Player, set Kept[Key] = Value) {}
        set Labels = Kept

# 置き場所: レベルに 1 つ置くデバイス。開始時にいる各プレイヤーに自分専用の表示を出す（途中参加者は省略）
per_player_label_device<public> := class(creative_device):
    Hud<private>:score_hud = score_hud{}
    Ready<localizes>:message = "準備完了"

    OnBegin<override>()<suspends>:void =
        LeaveSubscription := GetPlayspace().PlayerRemovedEvent().Subscribe(OnPlayerRemoved)
        defer:
            LeaveSubscription.Cancel()
        for (Player : GetPlayspace().GetPlayers()):
            Hud.Add(Player)
            Hud.SetFor(Player, Ready)
        Sleep(Inf)

    OnPlayerRemoved(Player:player):void =
        Hud.Forget(Player)
```

部品はプレイヤーごとに作ってmapに入れ、変えるときに取り出します。`slider_regular`など、値を後から変える部品も同じです。持つ部品が2つ以上なら、1つのclassにまとめてmapに入れましょう。

例のデバイスはレベルに1つ置くもので、開始時にいるプレイヤーに自分専用の表示を出します。途中参加者の処理は省いています。

### 10. 小技

この節は2025年の公開情報がもとで、まだ確かめていません。
WBPのアニメを使わずに文字を上下させたい場合は、`stack_box`に空の`color_block`と`text_block`を入れて、`color_block`の`SetDesiredSize`を0.1秒ほどの間隔で変えます。滑らかさが要る動きは、WBPのアニメで作ります（[UMGAnimationTrigger](UMGAnimationTrigger.md)）。

`material_block`に渡したマテリアルのテクスチャパラメータは、2025年5月の時点では画面に反映されませんでした（v44.00で直っているかは未確認です）。画像を出すだけなら`texture_block`、マテリアルに通すならWBPのtextureフィールドを使います（[UMGVerseFieldBinding](UMGVerseFieldBinding.md)の12）。

### 11. `SetText`で変える折り返しの文字は、slotを`Fill`にする

```verse
# 断片: 説明や状態のように文字が替わる行は Fill で置く
stack_box_slot{Widget := StateText, HorizontalAlignment := horizontal_alignment.Fill}
```

`AutoWrap := true`の`text_block`は、前のフレームでもらった幅で折り返します。`stack_box_slot`などで`HorizontalAlignment`を`Left`・`Center`・`Right`にしていると、もらう幅は文字の欲しい幅になります。そのため、`SetText`で長い文字に替えても、前の短い文字の幅に縛られます。パネルの幅や`WrapWidth`は効かず、細い帯に詰まって下へはみ出します。

縛られた幅より長い、英字や数字の続きのような「切れない語」があると、その語の幅まで広がって止まります。仮名だけなら、短い文字の幅のままです。一度空の文字（`""`）にすると縛りは外れますし、最初から長い文字で作った場合も縛られません。

直し方は、その文字のslotの`HorizontalAlignment`を`Fill`にすることです。もらう幅が毎回枠の幅になるので、縛られなくなります。`WrapWidth`を枠より狭くしている場合は、そちらが効きます。

## 版による違い

v43.12まで、`vector2` / `vector2i`の実体は`/UnrealEngine.com/Temporary/SpatialMath`にあって、UIとSpatialMathを両方usingしても、vector2の関数や演算子は曖昧になりませんでした。

## やってしまいがちなこと

- `canvas{Slots := array{...}}`に大量の部品を並べると、後から差し替えに困ります
- 表示中の参照を持たずにShowを重ねると、重複して表示されます
- Subscribeの戻り値を捨てると、Widgetを外した後もハンドラが動きます
- 自作のボタンにHighlightの見た目が無いと、何を選んでいるか分かりません
- UIのファイルで`/UnrealEngine.com/Temporary/UI`と`/UnrealEngine.com/Temporary/SpatialMath`を両方usingしてvector2の計算を書くと、3518になります

## 確認したこと
- 節1・2・4のサンプルは型チェックまでです。
- 片側だけ確認（v43.00、実機のみ）: 節6の内容。
- 未検証: 節7（一部のみ。v43.00）、節5のシーン外entityからの読み取り。
- ビルドで確認（v44.00）: 節8のvector2の3518。
- 未検証: 節9と節10は公開情報です。
- 確認済み（v44.10）: 節11の折り返しの幅。
- その他は公式ドキュメント（digestの宣言）に基づきます。

## 関連
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
