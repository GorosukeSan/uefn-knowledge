# WBP を使わない UI（Verse だけで組む）

> 要約: Widget Blueprint を作らず、Verse の `canvas` / `text_block` / `button_loud` 等だけで HUD やデバッグパネルを組むときの方法。`canvas_slot` を 1 つずつ足す、`Subscribe` の戻り値を解除する、`widget` を @editable にできないときの referencer クラス、自作ボタンの Highlight、v44.00 で `vector2` が UI 側の型に移って 3518 になる点を扱う。
> 対象: UEFN v44.00 ／ 確かさ: 項目ごとに印が違う。節 1・2・4 のサンプルは型チェックまで、節 6 は片側だけ確認、節 7 は未検証、節 8（vector2）はビルドで確認、その他は公式ドキュメント（digest の宣言）

## 問題 / 背景
- WBP は MCP での作成に制約が多く（[UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)）、量産したいデバッグ UI には重い。
- `widget` 型は `@editable` にできない。

## 解決策

### 1. canvas に canvas_slot を 1 つずつ足す
- `GetPlayerUI[Player]` に `canvas{}` を `AddWidget`。canvas の中身は配列リテラルで渡さず、`Root.AddWidget(canvas_slot{...})` で 1 つずつ追加する。
- 画面比率の位置に中央揃えで置くなら、アンカー Min = Max = (X, Y)、`Alignment = (0.5, 0.5)`、`SizeToContent = true`。
- 表示中の `player_ui` / `canvas` / 部品を option で保持し、`Show` の先頭で必ず `Hide()`（作り直し）、`OnEndSimulation` でも `Hide()`。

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

### 2. ボタンは Subscribe し、外したら解除する
- `button_loud.OnClick().Subscribe(Handler)` の戻り値を保持し、Widget を外したとき（自作の後始末の関数。Epic のイベントではない）に `Cancel()` する。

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

### 3. デバッグパネルは Verse UI で量産する
- インタラクト対象のメッシュと同じ entity にパネル component を置き、押しても閉じずに連続操作できるようにする。
- 項目一覧は子 entity の component から自動生成する（配列への登録が不要で、MCP からも追加できる）。
- デバッグ操作（例: ラウンドスキップ）は本番と同じ終了経路を通す（状態を直接書き換えない）。
- 公開前はフラグ、または entity ごと削除で外す。

### 4. @editable で Widget を選ばせる「referencer クラス」
- `widget` は @editable にできないので、Widget を返すだけの具象クラスを作り、WBP ごとにサブクラスで上書きする。@editable には `concrete_subtype(...)` を置き、実行時にインスタンス化して取り出す。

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
- `concrete_subtype(widget)` を直接 @editable にする形でも「エディタで WBP を選ぶ」用途に使える。

### 5. 画像を出す部品の注意
- Verse UI の `texture_block` は画像必須。アイコンがあるときだけ生成する。
- `/Verse.org/Assets` 等のテクスチャはハードコードせず `?texture` の @editable にする。internal フォルダの画像は Verse から参照できずビルドが通らない。
- 未検証: アイテムの prefab をワールドに出さずに一時生成し、`icon_component` / `rarity_component` / `description_component` を読んで表示する案は、シーン外 entity から読めるか確認していない。

### 6. 自作のボタン（カードなど）は Highlight を自分で見せる（片側だけ確認（v43.00、実機のみ））
- 中身を自由に入れられる `button`（`/UnrealEngine.com/Temporary/UI`。`button_slot` に overlay などを入れる）で作ったカードは、`button_regular` などと違い、マウスが乗っても・パッドのフォーカスが来ても見た目が変わらない。どれが選ばれているか分からない。
- `button.HighlightEvent()` / `UnhighlightEvent()` を待ち、枠の色（後ろに 1 枚大きい `color_block` を敷いて色を変える）や地の濃さを変える。表示が消えたら待ちを終える（`race` で閉じた知らせと並べる）。
- カード 1 枚の大きさは固定にしておく（地の `color_block` に `DefaultDesiredSize` を入れる）。あとで当たりの範囲を計算できる。
- `text_base` には `DefaultTextColor` / `DefaultTextSize` があり、`SetTextColor` / `SetTextSize` で変えられる。見出し・タイマーなどの見た目は、色と大きさを 1 か所（テーマ）に集めて渡す。
- `<localizes>` の文字列で `\n` の改行が使える（2 行の HUD）。

### 7. Virtual Pointer（TouchMapping）と UI をつなぐ（未検証: 一部のみ。v43.00）
- `TouchMapping` を `AddInputMapping` すると、`PointerSelect`（`input_action(vector3)`）が届く。位置が届くのは**押しているあいだだけ**（`BeginDetectEvent` → `DetectionOngoingEvent` → `EndDetectEvent`）。押していないときの位置（ホバー）は取れない。
- 値は viewport の座標で、画面の大きさを取る API が無い。`Player.DeprojectViewportToWorld(位置)` の光線の向きと、視点の向き（`fort_character` の視点の前）の差から、画面の割合に直せる：前・左・上の軸に分け、`横 = 0.5 - 0.5 × (左の成分 / 前の成分) / tan(水平の画角/2)`、`縦 = 0.5 - 0.5 × (上の成分 / 前の成分) / tan(垂直の画角/2)`（16:9 なら垂直の tan は水平の 9/16）。
- 画面の割合が分かれば、固定の大きさで並べたカードのどれを押したかを計算で当てられる（押した側を沈める・影を濃くする「押し込み」の表現）。マウスのハイライトと食い違うときは、押しているあいだだけ押し込みを優先する。
- 未検証: メニュー（`ui_input_mode.All`）を出しているあいだにも `PointerSelect` が届くか。届かなくてもボタンはふだんどおり押せるように作る。

### 8. vector2 は `/UnrealEngine.com/Temporary/UI` の型。SpatialMath と両方 using しない（ビルドで確認（v44.00））
- v44.00 で `vector2` / `vector2i` の実体が `/UnrealEngine.com/Temporary/UI` に移り、`/UnrealEngine.com/Temporary/SpatialMath` の `vector2` はその別名になった。UI のファイルは `using { /UnrealEngine.com/Temporary/UI }` だけで vector2 を作れる。
- 関数と演算子は両方のモジュールに定義があるため、**1 つのファイルで UI と Temporary/SpatialMath の両方を using すると**、vector2 / vector2i を引数に取る `Distance` `DistanceSquared` `DotProduct` `Lerp` `ReflectVector` `ToString` `ToVector2` / `ToVector2i` `IsAlmostEqual` `Equals`、`+` `-` `*` `/`、単項 `-` がすべて 3518（overload が 2 つ当たる）になる。
- 問題にならないもの: `vector2{X := …}` で作るだけ、`.X` / `.Y` を読むだけ、vector3 版の関数。上の `MakeSlot` のようにアンカーや Alignment を作るだけのコードはそのまま通る。
- 直し方: (1) UI のファイルから `Temporary/SpatialMath` の using を外す（vector3 の計算が要る処理は別ファイルへ）、(2) `(/UnrealEngine.com/Temporary/UI:)Distance(A, B)` のように修飾する。
- 型チェックが通っても、最終的には UEFN の BuildAll で確かめる。
- `Temporary/SpatialMath` 自体は v44.00 のリリースノートで非推奨と告知されている。3D の計算は `/Verse.org/SpatialMath` に移していく。v44.00 のリリースノートで、45.00 から警告が出ると告知されている。

```verse
# NG: UI と Temporary/SpatialMath を両方 using して Lerp を呼ぶと、UEFN の BuildAll で 3518（overload が 2 つ当たる）
using { /UnrealEngine.com/Temporary/UI }
using { /UnrealEngine.com/Temporary/SpatialMath }

HalfWayBad(A:vector2, B:vector2):vector2 =
    Lerp(A, B, 0.5)
```

```verse
using { /UnrealEngine.com/Temporary/UI }
# using { /UnrealEngine.com/Temporary/SpatialMath }   # 同じファイルで併用しない

HalfWay(A:vector2, B:vector2):vector2 =
    (/UnrealEngine.com/Temporary/UI:)Lerp(A, B, 0.5)   # 併用せざるを得ないときは修飾する
```

### 版による違い
- v43.12 まで: `vector2` / `vector2i` の実体は `/UnrealEngine.com/Temporary/SpatialMath` にあり、UI と SpatialMath を両方 using しても vector2 の関数・演算子は曖昧にならなかった。

## アンチパターン
- `canvas{Slots := array{...}}` に大量の部品を並べ、後から差し替えに困る。
- 表示中の参照を保持せずに Show を重ね、重複表示する。
- Subscribe の戻り値を捨て、Widget を外した後もハンドラが動く。
- 自作のボタンに Highlight の見た目を付けず、マウス・パッドでどれを選んでいるか分からない。
- UI のファイルで `/UnrealEngine.com/Temporary/UI` と `/UnrealEngine.com/Temporary/SpatialMath` を両方 using し、vector2 の計算を書く（v44.00 から 3518）。

## 関連
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [WidgetLayeringAndVisibility](WidgetLayeringAndVisibility.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
