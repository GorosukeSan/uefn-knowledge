# Fortnite 標準 HUD の表示制御（fort_hud_controller）

> 要約: 機能 A・B などで Fortnite 標準 HUD（体力・ホットバー・ミニマップなど）を隠し、終わったら戻すときの決まり。`fort_playspace.GetHUDController()` の `fort_hud_controller` で、プレイヤー単位の `ShowElementsForPlayer` / `HideElementsForPlayer` / `ResetElementsForPlayer` だけを使う。複数の機能が同時に触ると打ち消し合うので、「自分が隠した人だけ戻す」所有権を設計する。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## 問題 / 背景
- 標準 HUD の制御は、`fort_playspace.GetHUDController()` が返す `fort_hud_controller` で行う（`player_ui.HideHUDElements` などは非推奨で、全員に効く）。
- HUD コントローラーの全体リセットや、全体配信イベント（リスポーン・強制テレポート・ラウンド終了）を受けた受け手が**対象全員の HUD を戻す**と、別の場所で隠している無関係なプレイヤーの非表示まで解除される。
- 「すべて」系の識別子に、残したい要素（ホットバー、インタラクト案内）が含まれる。
- 複数の機能がそれぞれ Reset すると、意図せず HUD が復帰する。

## 解決策

### 1. プレイヤー単位の Show / Hide / Reset だけを使う
- 島全体の HUD 設定（`ShowElements` / `HideElements` / `ResetElementVisibility`）には触れず、`ShowElementsForPlayer` / `HideElementsForPlayer` / `ResetElementsForPlayer` だけを使う。プレイヤー別の規則は全体の規則より優先され、全体リセットでは消えない。
- HUD 制御は薄い action にし、セットアップで Hide、クリーンアップで Reset を送る。対象要素の配列が空なら何もしない（安全側）。
- 隠すのがゲーム開始時の 1 回だけだと、セッションによってはミニマップ・体力・持ち物が出たままになった（タイミングで効かなかったと見られる）。ラウンドが始まるたびに隠し直すと、新しいセッションでも隠れたままになった（片側だけ確認（v43.10 実機））。

### 2. 「自分が隠した人」だけを戻す
- HUD を制御する自前の component が「自分が表示を切り替えたプレイヤー」を記録し、全体リセット時はその人だけ戻す（「自分が隠した人だけ戻す」オプションを持たせる）。
- 開閉が明確な UI（メニュー画面など）は、全体配信を受ける常駐 component に任せず、開閉時に HUD コントローラーを直接呼ぶ。

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

hud_hider := class:
    Playspace:fort_playspace
    Elements:[]hud_element_identifier
    var Controlled:[player]logic = map{}

    HideFor(Player:player):void =
        if (Elements.Length > 0):
            Playspace.GetHUDController().HideElementsForPlayer(Player, Elements)
            if (set Controlled[Player] = true) {}

    ResetControlled():void =
        for (Player -> Flag : Controlled):
            Playspace.GetHUDController().ResetElementsForPlayer(Player, Elements)
        set Controlled = map{}

# 置き場所: レベルに 1 つ置くデバイス。ボタンで隠し、別のボタンで「自分が隠した人だけ」戻す
hud_demo_device<public> := class(creative_device):
    @editable HideButton:button_device = button_device{}
    @editable ResetButton:button_device = button_device{}
    var Hider:?hud_hider = false

    OnBegin<override>()<suspends>:void =
        set Hider = option{hud_hider{Playspace := GetPlayspace(), Elements := array{creative_hud_identifier_minimap{}, creative_hud_identifier_health{}}}}
        HideButton.InteractedWithEvent.Subscribe(OnHide)
        ResetButton.InteractedWithEvent.Subscribe(OnReset)

    OnHide(Agent:agent):void =
        if (Player := player[Agent], H := Hider?):
            H.HideFor(Player)

    OnReset(Agent:agent):void =
        if (H := Hider?):
            H.ResetControlled()
```
（型チェック済み・v44.00）
- `GetHUDController` / `HideElementsForPlayer(Player, HUDElements)` / `ResetElementsForPlayer(Player, HUDElements)` は digest の宣言で確認した。`fort_playspace` はデバイスなどの `GetPlayspace()` で取る。

### 3. 要素は個別に列挙する
- `creative_hud_identifier_all` で隠すと、インタラクト案内（`creative_hud_identifier_interaction_prompts`）まで消える。
- `player_hud_identifier_all` はホットバーを含む。「全部隠してホットバーだけ表示」はどちらが勝つか不明なので、ホットバー（`creative_hud_identifier_player_inventory`）以外の要素を 1 つずつ隠す。
- 隠す要素は、`@editable` の logic 群（チェックボックス）→ `hud_element_identifier` 配列に変換する形にすると、レベル側で選べる。
- 綴りの揺れがある識別子は、digest に**両方ある**（`creative_hud_identifier_shileds` と `creative_hud_identifier_shields`、`creative_hud_identifier_mimimap` と `creative_hud_identifier_minimap`。確認済み（v43.00。digest と実機））。正綴り（`shields` / `minimap`）だけで隠せた（片側だけ確認（v43.00 実機））。誤綴り側は互換のために残っているものとして使わない。
- 案内向けの定型（片側だけ確認（v43.00 実機））: 体力（`health` / `health_numbers` / `shields` / `shield_numbers`）、ミニマップ（`minimap` / `map_prompts`）、建築（`build_menu` / `crafting_resources`）、チーム情報（`team_info` / `player_count` / `elimination_counter`）、ラウンド（`round_info` / `round_timer` / `storm_timer` / `storm_notifications`）、経験値（`experience_level` / `experience_supercharged` / `experience_ui`）、拾得（`pickup_stream`）を、`@editable` の logic 群で選ぶ。既存プレイヤー全員に隠した後、`Playspace.PlayerAddedEvent().Await()` で来た人にも隠す。
- プレイヤーごとの小さなラベル（今いるエリア名など）を右下に出すなら、`canvas_slot{Anchors Min=Max=(1,1), Alignment (1,1), Offsets margin{Left := -M, Top := -M}, SizeToContent := true}` で、プレイヤーごとに `canvas` ＋ `text_block` を 1 つ持ち、`SetText` で書き換える（[VerseOnlyUI](VerseOnlyUI.md) のアンカーを (1,1) にした形。エリア名の配送例は [02_SceneGraphDesign/SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)）。

### 4. 場所の移動は「前を戻す → 新しく隠す」の順
- 逆順だと、隠した直後に戻される。
- 同フレームで他の処理が戻す場合は、`Sleep(0.0)` 後に、プレイヤーが有効で対象のエリアにまだいるかを再確認して隠し直す（[UIStateSynchronization](UIStateSynchronization.md)）。1 フレーム一瞬見えるのは許容する。
- 強制テレポートやデバイス適用で HUD が戻ることがある。固定（着地・適用完了）まで隠し直す。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 置き場所: 移動先のエリアごとに 1 つ置くデバイス。プレイヤーが入ったら、前の非表示を戻してから隠し直す
hud_move_device<public> := class(creative_device):
    @editable Zone:mutator_zone_device = mutator_zone_device{}

    OnBegin<override>()<suspends>:void =
        Zone.AgentEntersEvent.Subscribe(OnEntered)

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            spawn{HideAfterMove(Player)}

    HideAfterMove(Player:player)<suspends>:void =
        Elements:[]hud_element_identifier = array{creative_hud_identifier_minimap{}, creative_hud_identifier_health{}}
        HUD := GetPlayspace().GetHUDController()
        # 前の非表示を先に戻し、そのあと新しく隠す。逆順だと隠した直後に戻される
        HUD.ResetElementsForPlayer(Player, Elements)
        HUD.HideElementsForPlayer(Player, Elements)
        # 同じフレームで他の処理が HUD を戻すことがあるので、1 フレーム待ち、まだ対象のエリアにいるプレイヤーだけもう一度隠す
        Sleep(0.0)
        if (Player.IsActive[], Zone.IsInVolume[Player]):
            HUD.HideElementsForPlayer(Player, Elements)
```

### 5. 配置漏れを確認する
- イベントを送るだけで、受け手の component が配置されていなかった事例がある。HUD 制御を追加したら、受け手の配置を確認する。

### 6. 参加直後の HUD 再構築で hide が外れる: 落ち着いてから掛け直す（未検証: ログの傍証からの推測）
- 「状態表示を隠しホットバーは残す」HUD 制御の理由を参加直後（リスポーンの通知と同時）に付けたところ、クライアントログに「Tried to Add an already active Scene: UIScene_BRGameUI_Minimap」が出て HUD が組み直され、ミニマップが出た。出現が落ち着いてから（0.5 秒）HUD だけ再適用する。同じ Key の理由は置き換えなので、何度掛けても重ならない。
- 音（Audio Mixer）の掛け直しは、同じミックスを聞く他人にもフェードがかかるので分ける（[AudioDevices](AudioDevices.md)）。

### 7. 他プレイヤーの頭上のネームプレートは HUD 要素ではない（片側だけ確認: ツールチップの読解。実機での確認は未）
- 標準の頭上のプレイヤー名は、標準 HUD を隠しても残る。Verse に切り替え API は無い（`hud_element_identifier` にも無い。v43.00 の digest）。設定は島設定とクラスデザイナー。クラスデザイナーの名前設定は、「名前を見られる側」の人のクラスで効く（ツールチップから判断）。
- 選べる最大距離は 10 m 刻み。隣の対象との距離より小さい刻みを選ぶ（距離は MCP で読んだ位置から計算できる）。

### v43.00 での変更
- 43.00 で HUD コントローラーの Apply Canvas Transform と Override Icon が独立して扱えるよう改善された。標準 HUD の位置調整が必要なら再確認する（未検証（v43 以降で変わった可能性））。

## アンチパターン
- 常駐 component が全体配信のたびに全員を Reset する。
- 機能 A と機能 B がそれぞれ Reset し、片方の非表示を解除する（所有者を 1 つにする）。
- `creative_hud_identifier_all` で一括非表示し、インタラクト案内が消える。

## 関連
- [UIStateSynchronization](UIStateSynchronization.md)
- [AudioDevices](AudioDevices.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [VerseOnlyUI](VerseOnlyUI.md)
