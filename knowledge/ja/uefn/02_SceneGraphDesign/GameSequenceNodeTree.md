# entity の木で作るステートマシン（sequence → node → transition → condition）と起動合図

> 要約: ゲームの流れを entity 階層で表すステートマシン。node に入ると配下へ「起動」、出ると「停止」を SendDown し、配下の機能はその間だけ動く。条件は変化時に SendUp で通知し、ポーリングしない。モード追加・流れの変更に Verse 改修が要らない。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（設計パターン。API 名は v43.00 の digest の宣言と照合した）

## 問題 / 背景
- ゲームの段階ごとに機能（スポナー・カウントダウン・HUD・入力）を入り切りしたいが、各機能が段階を知ると結合する。
- 条件を毎フレーム評価すると無駄が多い。

## 解決策

### 1. 起動と停止の合図は 2 種類だけ
`activated_event` / `deactivated_event`（node 入退場はその派生）を配下へ SendDown。**「起動の合図が届く場所に置く」**のが全機能共通の置き方。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 起動・停止の合図（自作。node 側の入退場の型はここでは省略して直接送る）
activated_event<public> := class(scene_event){}

deactivated_event<public> := class(scene_event){}

# 起動中だけ動く機能（Countdown など）の component
countdown_feature_component<public> := class<final_super>(component):
    StartEvent:event() = event(){}
    StopEvent:event() = event(){}

    Work()<suspends>:void =
        Sleep(Inf)

    OnSimulate<override>()<suspends>:void =
        loop:
            StartEvent.Await()
            race:
                Work()
                StopEvent.Await()

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (activated_event[SceneEvent]) then StartEvent.Signal()
        else if (deactivated_event[SceneEvent]) then StopEvent.Signal()
        false

# 送る側（node）: 入るときと出るときに配下へ SendDown する
node_component<public> := class<final_super>(component):
    Enter():void =
        Entity.SendDown(activated_event{})

    Exit():void =
        Entity.SendDown(deactivated_event{})
```
（型チェック済み・v44.00）

### 2. 木の形
```
Sequence (sequence_component)          ← ラウンド開始で RunSequence、終了で停止
├─ Node_Lobby (node_component)
│  ├─ Countdown (countdown_component)  ← 起動中だけ動く機能
│  └─ ToPlay (transition_component, Target=Node_Play, Priority=0)
│     └─ Cond (countdown_finished_condition)   ← 直下に条件 1 つ
└─ Node_Play (node_component)
   └─ Spawner ...
```
- node の実行は Enter のあと `defer: Exit(Reason)` で必ず出る処理を通す。
- 子の transition の準備完了を待ってから評価。同時に満たしたら Priority で選ぶ。
- 結果は `result(transition_result, node_error)` で返し、node が見つからない等は Failed にする。
- node から次の node へ移る間に `Sleep(0.0)` を挟む。

### 3. 条件 component
- 基底は `IsSatisfied()<decides><transacts>` と `NotifyChanged()`（SendUp）だけ。
- 組み合わせ部品 `condition_all` / `condition_any`（子が無いとき all は満たし、any は満たさない）。
- 具体的な条件は、その材料を持つ機能の条件用 Kit に置き、関係イベントを OnReceive で受けて NotifyChanged を呼ぶだけ。

### 4. モード選択も木で表す
モード選択 component は入力を持たず、UI ボタンが `Select(Mode:entity)` を呼ぶ。起動していないか既に決まっていれば無視、決まったら mode_changed を全体通知、停止時に選択を消す。分岐は遷移の下の「モード選択済み条件（Mode := entity）」。モード追加は entity 追加のみ。

## アンチパターン
- 機能が「今どの段階か」を enum で問い合わせて自分で判断する。
- 条件を毎フレームポーリングする。

## 関連
- [GameLoopStepPattern](GameLoopStepPattern.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
