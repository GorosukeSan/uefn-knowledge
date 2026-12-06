# メニュー表示中の入力（Input Mapping の付け外し・押下イベント・使えない入力アクション）

> 要約: メニュー（入力モード All）表示中にタブ送り・戻るなどのキー入力を受けたいときの決まり。UI 用の入力アクションは `MenuNavigationMapping` を有効にしないと届かない。付け外しは参照カウントで行い、0 になったときだけ `RemoveInputMapping` する。「1 回押したら 1 回」の操作は `BeginDetectEvent` を待つ（`TriggerActivationEvent` は離したときにも届く）。`IA_UI_PrimaryBack` などは保存時の検証で落ちる。ループで同じ Mapping を何度も Add すると入力が壊れる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（実機での記録。各項目に版を併記）

## 問題 / 背景
- `ui_input_mode.All` の間は、キャラクター操作の入力アクションが届かない。
- UI 用の入力アクション（`/Verse.org/Input/UI` の NextTab など）は、`MenuNavigationMapping` を有効にしないと届かない（既定で無効）。
- 閉じてすぐ開き直すと、旧 Widget の後始末（`RemoveInputMapping`）が新 Widget の開始（`AddInputMapping`）より**後に**来て、開いたのに入力が効かない。
- `GetInputEvents(Action).TriggerActivationEvent` は、**押したときと離したときの両方**で届くことがあり、ダイアログを閉じた直後に下のメニュー画面まで閉じる二重処理が起きた。

## 解決策

### 1. MenuNavigationMapping は表示中だけ、参照カウントで付け外す
- 表示時に `PlayerInput.AddInputMapping(MenuNavigationMapping)`、閉じたら外す。ただし**プレイヤーごとの利用数を数え、0 になったときだけ** `RemoveInputMapping` する。
- この処理は共通部品（例: `menu_input_counter`）にまとめる。3 か所目で重複したら共通化する。
- キャラクター操作の Mapping は既定で有効。**外さない**（外すと移動不能になる）。`InteractMapping` は v44.00 の digest で `@experimental` が付いていない。既定で有効かどうかは分からないので、足すだけで外さない。

```verse
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Input/UI }
using { /Verse.org/Simulation }

# 呼び出し側: メニューの Show で Acquire、Hide（defer）で Release を呼ぶ
menu_input_counter := class:
    var Counts:[player]int = map{}

    Acquire(Player:player):void =
        N := Counts[Player] or 0
        if (N = 0, Input := GetPlayerInput[Player]):
            Input.AddInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = N + 1) {}

    Release(Player:player):void =
        N := Counts[Player] or 0
        if (N <= 1, Input := GetPlayerInput[Player]):
            Input.RemoveInputMapping(MenuNavigationMapping)
        if (set Counts[Player] = Max(N - 1, 0)) {}

# 押した瞬間だけ待つ（入力を取れないプレイヤーでは終わらせない）。呼び出し側は suspends の文脈で呼ぶ
AwaitPress(Player:player, Action:input_action(logic))<suspends>:void =
    if (Input := GetPlayerInput[Player]):
        Input.GetInputEvents(Action).BeginDetectEvent.Await()
    else:
        Sleep(Inf)
```
（型チェック済み・v44.00）
- `GetPlayerInput` は `/Verse.org/Input` のもの（`/UnrealEngine.com/ControlInput` 版は非推奨）。`player_input.AddInputMapping` / `RemoveInputMapping` / `GetInputEvents` は digest の宣言で確認した。

### 2. 押した瞬間だけ欲しい入力は BeginDetectEvent を待つ
- タブ送り・決定など「1 回押したら 1 回」の操作は、`GetInputEvents(Action).BeginDetectEvent.Await()`。
- `TriggerActivationEvent` は離したときにも届く場合がある。押下で閉じた後に離しが来ても害のない操作（Back で閉じる）以外には使わない。
- digest の説明: 1 回の押下で `BeginDetectEvent` →（`DetectionOngoingEvent`）→ `TriggerActivationEvent` → `EndDetectEvent` の順に届き、`BeginDetectEvent` と `EndDetectEvent` は必ず 1 対で発火する。押下 1 回を数えるなら `BeginDetectEvent` が確実。
- 要確認: `TriggerActivationEvent` が離したときにも届く原因は推定（現象は実機で確認した）。`logic` の値として、押下で true・離しで false が届いている可能性があり、そうなら値が true のときだけ処理する手もある（未確認）。

### 3. 使える UI 入力と既定キー
| アクション | キーボード | パッド |
|---|---|---|
| NextTab / PreviousTab | E / Q | RB / LB |
| NextPage / PreviousPage | C / Z | RT / LT |
| Back | Esc | ビュー（Back）ボタン |

### 4. 使えない（参照禁止の）入力アクション
- `IA_UI_PrimaryBack`（パッド B 相当）、`IA_UI_PrimaryForward`、`/CommonUI/GenericInputActionDataTable` は参照禁止。**コンパイルは通るが、保存時の検証で「Disallowed reference」になる**。保存後に出力ログの `LogValkyrieValidation: Error: Disallowed reference` を確認する。
- 参照許可リストに載っていても `InternalOnly` のもの（`IA_SwitchHotbar` など）は、不正な参照になる。
- 結論: **パッドの B ボタンで閉じる UI は作れない**（v43.x では。v44.00 では確かめていない）。戻るは Back（Esc / ビューボタン）を使う。
- Esc は Fortnite 側のメニューに取られて届かないことがある。戻る操作を別の入力（例: 武器のセカンダリ）にも割り当てて保険にする。

### 5. 付け外しの結論: 参照カウントを既定にする。「外さず毎回付ける」は要確認
実機で見た記録は食い違っている。
- 付けっぱなし（閉じるときに外さない）に統一したところ、`MenuNavigationMapping`（既定無効）が導入画面を出した時点から有効のままになり、Esc が UI Back に、E が NextTab に取られ、Fortnite メニューもインタラクトも効かなくなった。使っている画面が無くなったら外す（参照カウント）のが正しい形（片側だけ確認（v43.10 実機））。
- 逆に、途中参加者で Menu / OK が押せなかった件では、`RemoveInputMapping` をやめて「出すたびに Add」だけにすると、1 回の確認では直った。ただしこの形は、上の「付けっぱなしで Esc が取られる」症状を再び招く危険があり、食い違ったまま。
- 途中参加者で押せなくなる原因の候補は、(a) Mapping を数が 0 → 1 のときだけ付けており、一度付け損ねると二度と付かない、(b) キャラクターが出る前に操作用 UI の土台を足したまま、の 2 つ（未検証: 推測）。
- 結論: **1 の参照カウント（0 になったときだけ外す）を既定にする**。付け損ねの対策として、0 → 1 のときだけでなく、キャラクター出現（`respawned` など）のきっかけで「付いているはず」を再確認し、付け直す。周期的な再 Add は入力を壊す（実機で 1 回確認。7）ので、きっかけごとに「同じキャラクターにはまだ付けていない」ときだけ Add する。
- 要確認: 「外さず毎回付ける」が、Esc / E を奪わずに途中参加者の入力不能を直せるかは未検証。決着したらこの節を書き換える。
- 開くキーの入力アクションが MCP から書き換えられない一覧にある場合の扱いは [TouchInputUI](TouchInputUI.md)。

### 6. v44.00 の Scene Graph Input（`@experimental`。公開できない）
digest の宣言と v44.00 のリリースノートの内容。実行時の挙動は未確認。
- **`player_input.AddMapping(InputMapping)<transacts>:cancelable`**: 呼ぶたびに 1 つの「hold」になり、すべての hold が Cancel されるまで mapping は有効のまま。返った `cancelable` の Cancel は、その呼び出しの分だけを外す。`RemoveInputMapping` はこの hold を外さない。→ 1 の参照カウントを自前で書かなくてよくなる形だが、`@experimental` なので、公開する島では 1 の `AddInputMapping` / `RemoveInputMapping` + 自前の参照カウントを使う。両方を混ぜると `RemoveInputMapping` で外れない hold が残るので、混ぜない。
- **`player_input.Subscribe(E:entity, Priority:rational)<transacts>:cancelable`**: entity が `input_event` の scene event を受け取る。component の `OnReceive` を override し、`logic_input_event` / `float_input_event` / `vector_input_event` に型で当てて処理する（`input_event(t)` のままでは当てられない）。`true` を返すと consume して、低い優先度へ届かなくなる。entity がシーンに無い間は届かず、戻れば購読し直さずに届く。
- 優先度は `InputPriorities` の帯（高い順に `Modal` / `Menu` / `HUD` / `Game`）。間が広く空けてあるので、自分の優先度を間に挟める。同じ優先度は購読した順。→ 「確認ダイアログを閉じたら下のメニュー画面まで閉じた」（2 の二重処理）のような問題は、ダイアログを `Modal`、メニュー画面を `Menu` にして consume する形で避けられる見込み（未検証）。
- `input_event` の中身: `Player`、`Action`、`Value`（EndDetect では 0）、`Phase`（`input_evaluation_phase`: BeginDetect / DetectionOngoing / TriggerActivation / CancelActivation / EndDetect）、`ElapsedSeconds`。押下 1 回を数えるなら `Phase = BeginDetect` か `TriggerActivation` を選ぶ（2 と同じ考え方）。
- 既知の制限（v44.00 のリリースノート）: 入力はサーバーだけで届く。consume しても Fortnite 側の操作（移動・射撃など）は止まらない。入力アクションを `=` で比べると、一致していても失敗することがある。`Move` の `Left` 成分は、右へ動くと正の値になる。
- `GetInputEvents` の説明（digest の宣言）: サーバーのセットアップ中に購読する。`<predicts>` のハンドラはクライアントでも動く。

### 7. 同じ Mapping をループで何度も Add しない。キャラクターごとに 1 回（片側だけ確認（v43.10。1 回の確認））
- 押下を待つ `race` を一定間隔でやり直す周期ループが、毎周 `AddInputMapping(RangedWeaponMapping)` を呼んでいた。メニューを開く入力（WeaponSecondary）は同じ Mapping に含まれ、再 Add の連打で入力の状態が壊れ、状態が変わった後（乗り物から降りたあとなど）にメニューが開かなくなった。**「何度 Add しても増えない（冪等）」という前提は誤り**。壊れた状態は、そのセッションの間は戻らなかった。
- 発生は 2 つの変更の重なり（呼ぶたびに Add する待ち関数の新設 + 一定間隔の再評価）だった。リビジョン履歴で「いつから」を絞ると早い。
- 形: 同じ `fort_character` に 1 回だけ Add し、キャラクターが替わったら（リスポーン後）もう一度 Add する。キャラクターが出る前は Add しない。記録はセッション寿命の持ち主に置き（モジュールの `weak_map(player, …)` は保存データになる。[01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)）、退出者の行は消す。

```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Assets }
using { /Verse.org/Input }
using { /Verse.org/Simulation }

# 周期ループからは呼ばない。呼び出し側: キャラクター出現（リスポーン）などのきっかけのハンドラ。
# 退出したプレイヤーの行は、退出のハンドラから Forget で消す
mapping_once := class:
    var AddedChar<private>:[player]fort_character = map{}

    IsAddedFor<private>(Player:player, Char:fort_character)<transacts><decides>:void =
        Prev := AddedChar[Player]
        Prev = Char

    Ensure(Player:player, Mapping:input_mapping):void =
        if:
            Char := Player.GetFortCharacter[]
            not IsAddedFor[Player, Char]
            Input := GetPlayerInput[Player]
        then:
            Input.AddInputMapping(Mapping)
            if (set AddedChar[Player] = Char) {}

    # 退出したプレイヤーの行を消す
    Forget(Player:player):void =
        var Rest:[player]fort_character = map{}
        for (Key -> Value : AddedChar, Key <> Player):
            if (set Rest[Key] = Value) {}
        set AddedChar = Rest
```
（型チェック済み・v44.00）
- 効かなかった対処（反例。いずれも実機の結果）: 降りた後に `MenuNavigationMapping` を Add（効果なし。5 の「付けたままだと Esc が取られる」とも衝突）、降りた直後に `RangedWeaponMapping` を Add、乗り物用のカメラ・操作デバイスを外す順序の入れ替え。「座ると武器の入力が切れて足し直されない」という説も、「装備しただけで壊れる」という観察で反証された。
- 「押すたび・開くたびに Add」する箇所（周期ではないもの）は、害があるかは未確認（未検証）。
- 参照カウントの `Release` は `defer` で呼ぶ。外から止められる（race で負ける）と回数が戻らない（未検証: ビルドまで）。

## アンチパターン
- 「Add は何度呼んでも同じ」と考えて、定期ループや待ちのやり直しのたびに `AddInputMapping` する（入力が壊れ、セッション中は戻らない）。
- 閉じるたびに無条件で `RemoveInputMapping`（開き直しの競合で入力が死ぬ）。
- タブ切替に `TriggerActivationEvent` を使い、1 回押しで 2 タブ進む。
- `IA_UI_PrimaryBack` を参照してビルドが通ったから OK と判断する（保存時に落ちる）。

## 関連
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
- [TouchInputUI](TouchInputUI.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
- [01_VerseLanguage/WeakMapScopes](../01_VerseLanguage/WeakMapScopes.md)
