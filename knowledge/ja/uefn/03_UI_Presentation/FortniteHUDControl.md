# Fortnite 標準 HUD の表示制御（fort_hud_controller）

> 要約: 標準HUDを隠したのに別の機能のせいで勝手に戻る、戻してはいけない人まで戻る、というときの決まりです。`fort_hud_controller`のプレイヤー単位の関数だけを使い、「自分が隠した人だけ戻す」形にします。
> 対象: UEFN v43.00

## 気づくとHUDが戻っている

体力やホットバー、ミニマップなどの標準HUDは、`fort_playspace.GetHUDController()`が返す`fort_hud_controller`で出し入れします。`player_ui.HideHUDElements`などは非推奨で、全員に効きます。

困りやすいのは戻すときです。リスポーン・強制テレポート・ラウンド終了のような全員に配られるイベントを受けて、対象全員のHUDを戻すと、別の場所で隠していた無関係なプレイヤーの非表示まで解除されます。HUDコントローラーの全体リセットを受けた場合も同じです。

複数の機能がそれぞれResetする場合も、意図しないタイミングでHUDが復帰します。また、「すべて」系の識別子には、残したいホットバーやインタラクト案内も含まれています。

## 使い方

### 1. プレイヤー単位のShow / Hide / Resetだけを使う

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
    @editable
    HideButton:button_device = button_device{}
    @editable
    ResetButton:button_device = button_device{}
    var Hider:?hud_hider = false

    OnBegin<override>()<suspends>:void =
        set Hider = option{hud_hider{Playspace := GetPlayspace(), Elements := array{creative_hud_identifier_minimap{}, creative_hud_identifier_health{}}}}
        HideSubscription := HideButton.InteractedWithEvent.Subscribe(OnHide)
        ResetSubscription := ResetButton.InteractedWithEvent.Subscribe(OnReset)
        defer:
            HideSubscription.Cancel()
            ResetSubscription.Cancel()
        Sleep(Inf)

    OnHide(Agent:agent):void =
        if (Player := player[Agent], H := Hider?):
            H.HideFor(Player)

    OnReset(Agent:agent):void =
        if (H := Hider?):
            H.ResetControlled()
```
（型チェック済み・v44.00）

ボタンを押すとミニマップと体力を隠し、別のボタンで戻すデバイスです。使っているのは`HideElementsForPlayer`と`ResetElementsForPlayer`で、表示したいときは`ShowElementsForPlayer`があります。`fort_playspace`はデバイスなどの`GetPlayspace()`で取れます。

島全体の設定（`ShowElements` / `HideElements` / `ResetElementVisibility`）には触れません。というのも、プレイヤー別の規則は全体の規則より優先されていて、全体リセットでは消えないためです。

HUD制御は薄いactionにして、セットアップでHide、クリーンアップでResetを送る形がオススメです。対象要素の配列が空なら何もしないようにしておくと安全です。

また、隠すのをゲーム開始時の1回だけにすると、セッションによってはミニマップ・体力・持ち物が出たままになることがあります。v43.10では、ラウンドが始まるたびに隠し直すと、新しいセッションでも隠れたままになりました。

### 2. 「自分が隠した人」だけを戻す

上のコードでは、隠したプレイヤーを`Controlled`に記録しています。全体リセットのときはこの人たちだけを戻すので、よそで隠されているプレイヤーには影響しません。自前のHUD制御componentには、この「自分が隠した人だけ戻す」オプションを持たせておきましょう。

メニュー画面のように開閉がはっきりしているUIは、全体配信を受ける常駐componentに任せず、開くときと閉じるときにHUDコントローラーを直接呼びます。

### 3. 要素は個別に列挙する

`creative_hud_identifier_all`でまとめて隠すと、インタラクト案内（`creative_hud_identifier_interaction_prompts`）まで消えます。

`player_hud_identifier_all`にはホットバーが含まれます。ホットバーだけ残したい場合は、ホットバー（`creative_hud_identifier_player_inventory`）以外の要素を1つずつ隠してください。

隠す要素は、`@editable`のlogic（チェックボックス）を並べて`hud_element_identifier`の配列に変換すると、レベル側で選べるようになります。

識別子には綴り違いが両方あります。`creative_hud_identifier_shileds`と`creative_hud_identifier_shields`、`creative_hud_identifier_mimimap`と`creative_hud_identifier_minimap`です。v43.00のセッションでは、正しい綴り（`shields` / `minimap`）だけで隠せました。誤綴りの方は使いません。

案内向けによく選ぶ組み合わせは次のとおりです。

| まとまり | 識別子 |
|---|---|
| 体力 | `health` / `health_numbers` / `shields` / `shield_numbers` |
| ミニマップ | `minimap` / `map_prompts` |
| 建築 | `build_menu` / `crafting_resources` |
| チーム情報 | `team_info` / `player_count` / `elimination_counter` |
| ラウンド | `round_info` / `round_timer` / `storm_timer` / `storm_notifications` |
| 経験値 | `experience_level` / `experience_supercharged` / `experience_ui` |
| 拾得 | `pickup_stream` |

今いる全員に隠した後で入ってきた人は、`Playspace.PlayerAddedEvent().Await()`で待って同じように隠します。

プレイヤーごとに今いるエリア名などを右下に出したい場合は、`canvas_slot{Anchors Min=Max=(1,1), Alignment (1,1), Offsets margin{Left := -M, Top := -M}, SizeToContent := true}`を使います。プレイヤーごとに`canvas`と`text_block`を1つ持ち、`SetText`で書き換える形です。[VerseOnlyUI](VerseOnlyUI.md)のアンカーを(1,1)にしたもので、エリア名の配送例は[02_SceneGraphDesign/SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md)にあります。

### 4. 場所の移動は「前を戻す → 新しく隠す」の順

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# 置き場所: 移動先のエリアごとに 1 つ置くデバイス。プレイヤーが入ったら、前の非表示を戻してから隠し直す
hud_move_device<public> := class(creative_device):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}

    OnBegin<override>()<suspends>:void =
        EnterSubscription := Zone.AgentEntersEvent.Subscribe(OnEntered)
        defer:
            EnterSubscription.Cancel()
        Sleep(Inf)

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
        if (GetPlayspace().GetPlayers().Find[Player], Zone.IsInVolume[Player]):
            HUD.HideElementsForPlayer(Player, Elements)
```
（型チェック済み・v44.00）

エリアに入ったら、前の非表示を戻してから新しく隠すコードです。順番が逆だと、隠した直後に戻されます。

同じフレームで他の処理がHUDを戻すこともあるので、`Sleep(0.0)`の後に、プレイヤーがまだ島にいて、エリアの中にいるかを確かめて隠し直しています（[UIStateSynchronization](UIStateSynchronization.md)）。1フレームだけ見えるのは許容します。

強制テレポートやデバイスの適用でHUDが戻る場合もあります。着地や適用が終わって固定されるまで、隠し直してください。

### 5. 配置漏れを確認する

イベントを送っているのに、受け手のcomponentがレベルに置かれていないと、何も起きません。HUD制御を追加したら、受け手がちゃんと配置されているかを確認してください。

### 6. 参加直後のHUD再構築でhideが外れる: 落ち着いてから掛け直す

参加直後（リスポーンの通知と同時）に「状態表示を隠してホットバーは残す」制御をかけると、ミニマップが出てくることがあります。このとき、クライアントログには「Tried to Add an already active Scene: UIScene_BRGameUI_Minimap」と出ます。

対策は、出現が落ち着いてから（0.5秒後）HUDの分だけをもう一度適用することです。非表示の理由をKeyで管理して、同じKeyは置き換える作りにしておくと、何度掛けても重なりません。音（Audio Mixer）まで掛け直すと、同じミックスを聞いている他の人にもフェードがかかるので、分けて扱います（[AudioDevices](AudioDevices.md)）。

### 7. 他プレイヤーの頭上のネームプレートはHUD要素ではない

標準HUDを隠しても、頭上のプレイヤー名は残ります。`hud_element_identifier`にはネームプレートがなく、Verseの切り替えAPIもありません（v43.00のdigest）。

設定するのは島設定とクラスデザイナーです。クラスデザイナーの名前設定は、ツールチップの説明では「名前を見られる側」の人のクラスで効きます。

選べる最大距離は10 m刻みです。隣の対象との距離より小さい値を選びます。距離はMCPで読んだ位置から計算できます。

### 8. 標準HUDの見た目をWBPに差し替える: HUD Controllerデバイス + ビューモデル

HUDの見た目を自分のWBPにしたい場合は、Verseは要りません。公式ドキュメントの流れは次の4つです。

1. WBPにFortniteのビューモデルを足す
2. 部品をビューモデルの値にバインドする
3. HUD Controller（HUD制御）デバイスのShow HUDを「はい」にして、上書きの欄にWBPを入れる
4. 向きと位置を決める

差し替えられるのは、プレイヤー情報（Player Info Widget Override）、装備中のアイテム（Equipped Item Info Widget Override）、クイックバーの枠（Custom Quickbar Slot Widget Override）です。プレイヤー情報のWBPには、分隊の一覧も入れられます。

チームメンバーのような一覧は、2枚のWBPで作ります。

1. 1件分のWBPを作る
2. 並べる側のWBPにStack Boxを置き、「ビューモデル拡張機能を追加」で1件分のWBPをエントリーに選んで、エントリーのビューモデルを指定する
3. Stack BoxのSet Itemsに、ビューモデルの配列をバインドする

こうすると件数に応じて中身が自動で増えます。分隊の一覧なら、足すビューモデルは「Device - HUD Controller Team/Squad Player Info List」です。エントリーのビューモデルには`HUDPlayerInfoListViewModel`、Set ItemsにはTeam/Squad Player Info Arrayを選びます。Set Itemsが出てこないときは、一度コンパイルしてください。

体力やシールドのバーも自作できます。数値は、TextのTextプロパティにビューモデルのHealth / Shieldを`To Text (Double)`で変換して渡します（体力はfloat型なので変換が要ります）。円や箱のバーは、UI用マテリアルのインスタンスをImageのBrushに入れます。そのBrushに`Set Scalar Parameter`の変換関数を足し、Progressなどのパラメータ名にHealthをバインドします。名前がマテリアル側と違うと動きません。Progressは0〜100に正規化して、FortniteのHPの範囲に合わせます。

自分の情報だけでよければ、Team/Squad Player Info ListビューモデルのControlling Player Infoからも取れます。自分と分隊を別のWBPにする場合は、自分の側にHUD Controller Player Infoビューモデルを使い、分隊側は一覧にします。表示するには、HUD ControllerデバイスのShow HUDをYesにして、Player Info Widget OverrideにWBPを入れます。

吹き出しチャットは、IslandSettingsで有効にして、用意された見た目から選びます。

### v43.00での変更

43.00で、HUDコントローラーのApply Canvas TransformとOverride Iconを独立して扱えるようになりました。標準HUDの位置を調整したい場合は見直してみてください。

## 避けたい書き方

- 常駐componentで、全体配信のたびに全員をResetしないでください。
- 2つの機能がそれぞれResetすると、片方の非表示をもう片方が解除します。HUDを触る所有者は1つにしましょう。
- `creative_hud_identifier_all`で一括非表示にすると、インタラクト案内まで消えます。

## 関連
- [UIStateSynchronization](UIStateSynchronization.md)
- [AudioDevices](AudioDevices.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [VerseOnlyUI](VerseOnlyUI.md)
