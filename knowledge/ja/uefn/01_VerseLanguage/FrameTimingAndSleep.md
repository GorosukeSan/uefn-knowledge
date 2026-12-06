# 同フレームの処理順と Sleep の使い分け

> 要約: 同じ通知を複数の component が同じフレームで処理すると、後勝ちの順序が保証されず互いの設定（HUD の表示/非表示など）を打ち消し合う。後から確定させたい側は `Sleep(0.0)` で1フレーム（次の tick まで）遅らせ、対象の状態を再確認してから適用する。Sleep を分割した待機は数フレームずつ遅れる点にも注意。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## 問題 / 背景
- 全体配信（リスポーン、強制移動、状態 ID 変化、退出処理）を複数の受け手が処理し、ある受け手が同じフレームで「戻し」を行うと、別の受け手の「隠す」が処理順次第で消される。
- インベントリ・装備通知のハンドラ内で component を付け替える、報酬付与（同じイベントの別受け手）の完了前に所持数を読む、といった同フレームの依存で不整合が起きる。
- `Sleep(T)` は指定時間後の「フレーム」で戻る。`Sleep(1.0)` ×5 と `Sleep(5.0)` ×1 では前者が数フレーム遅れ、後者側の終了処理で前者が打ち切られて最後の通知（カウント 0 の表示）が届かなかった可能性がある（未検証。コード読みからの推定）。

## 解決策

### 1. 後勝ちさせたい処理は Sleep(0.0) 後に再確認して適用
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

hud_hide_component<public> := class<final_super>(component):
    # 対象のエリアにいるプレイヤー
    var PlayersInArea<private>:[player]logic = map{}

    # エリアの判定をする側が呼ぶ（即時の文脈）
    OnAreaEntered<public>(Player:player):void =
        if (set PlayersInArea[Player] = true) {}
        spawn{ReapplyHideHUD(Player)}

    OnAreaExited<public>(Player:player):void =
        if (set PlayersInArea[Player] = false) {}

    ReapplyHideHUD(Player:player)<suspends>:void =
        Sleep(0.0)                          # 同フレームの「戻し」の後に回す
        if (IsStillInArea[Player]):         # 待っている間に出たかもしれないので、もう一度確かめる
            HideHUD(Player)

    IsStillInArea(Player:player)<transacts><decides>:void =
        PlayersInArea[Player]?

    HideHUD(Player:player):void =
        Print("HUD を隠す")
```
（型チェック済み・v44.00）
- `Sleep(0.0)` は次の tick（フレーム、更新）まで待つ。確認済み（v43.00）: `Sleep(0.0)` の前後で `GetSimulationElapsedTime()` が約 0.033 秒増えた（30Hz の 1 tick ぶん）。v43 digest の説明とも一致する。「1フレーム遅らせる」はこの仕様どおり。
- それでも、待っている間に状態は変わり得るので、Sleep(0.0) の後の再確認は必ずセットにする。
- `Sleep` の特殊値: `0.0` = 次の tick、`Inf` = キャンセルされるまで永遠に待つ（race の「勝たない枝」用）、負の値 = 譲らずに即座に終わる（待つかどうかを値で切り替えたいとき）（digest で裏付け）。

### 2. 通知ハンドラの中で通知元の構造を変えない
インベントリ/装備の変更通知の中で component を付け替えるなどの操作は、1フレーム待ってから行う。

### 3. 最終値はループの中ではなく正常終了フックで1回送る
カウントダウンの「0」のような最終状態は、分割 Sleep のループに任せず、シーケンスの正常終了コールバックで1回だけ送る。中断（Abort）では送らない。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

countdown_display_component<public> := class<final_super>(component):
    # 途中で打ち切る側が Signal する
    AbortEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Finished := race:
            block:
                CountDown(5)
                true
            block:
                AbortEvent.Await()
                false
        if (Finished?):
            ShowCount(0)     # 最終値は、正常に終わったときだけ 1 回送る

    # 5, 4, 3, 2, 1 を 1 秒ずつ出す。0 はここでは出さない
    CountDown(From:int)<suspends>:void =
        for (Step := 0..From - 1):
            ShowCount(From - Step)
            Sleep(1.0)

    ShowCount(Count:int):void =
        Print("{Count}")
```
（型チェック済み・v44.00）

### 4. Sleep(Inf) の後には到達しない
ログや後処理は待機より前に書く。

### 5. 公式ドキュメントによる補足
- （公式ドキュメント。v43 digest で裏付け）`GetSecondsSinceEpoch()` は1つのトランザクションの中では固定値になる。v43 で入った `SecondsSinceEpochClock.GetSeconds()` も同じ値（確認済み（v43.00）: 同じ関数内で差 0、`Sleep(0.5)` を挟むと約 0.5 増える）。経過時間は `GetSimulationElapsedTime()` で測る。一時停止・倍速が要るラウンド内の時間は v43 の `timer` でも数えられる（`@experimental`。→ [TimerAndPlayable](TimerAndPlayable.md)）。同じトランザクションの中で2回呼んでも差は 0 なので処理時間は測れず、同じトランザクションの中で2回クールダウン判定をすると2回目は必ず拒否される。`using { /Verse.org/Verse }` が必要。
- （公式ドキュメント）処理時間を測るなら `profile("タグ"):` で式を囲む。式の値はそのまま返り、実行時間がログに出る。
- （公式ドキュメント）キャンセルは suspension point でしか効かない。長いループには `Sleep(0.0)` を挟む（→ [ConcurrencyRules](ConcurrencyRules.md) の 8）。

### 6. 毎フレームの処理を軽くする型（未検証: ビルドのみで確認した型で、性能は計測していない）
- 多数の物の位置を、人数分・毎フレーム読み直して配列を作り直す → フレームの初めに 1 回読んで使い回し、半径で先に絞る。
- `scene_event` の問い合わせを、相手がいなくても毎フレーム出す → いるときだけ、0.1〜0.2 秒ごとにする。
- 線などの entity を毎フレーム探して書き換える → 覚えておき、端が一定以上（例 3 cm）動いたときだけ書く。
- HUD を変化が無くても丸ごと送る → 差分があるときだけ送る（[03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)）。
- 多数の entity を毎フレーム動かす演出 → Niagara 1 つにする（[03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md) の 6）。
- 敵などを同じフレームでまとめて出す → 1 フレームに 1 体ずつ出す。

### 7. 一定間隔の処理は実際に経過した時間で積分する（片側だけ確認（v43.00〜v43.12。コード読みで原因を特定、実機での改善は未確認））
- 一定間隔で動かしているのに、加速量へ別の間隔分の時間を足していて、加減速が意図とずれて効いていた。間隔の定数と積分に使う時間を同じ値（または実測した経過時間）にする。
- ガタつきの調査では、同じ値の毎回の書き込み、止まっている間の移動命令の繰り返しも除く。

### 8. 排他にしたい状態の印は `Sleep(0.0)` の前に付ける（片側だけ確認（v43.00〜v43.12。呼び出し順をコードで追跡））
- ある処理が `spawn` して `Sleep(0.0)` で 1 フレーム待ってから「再生中」の印を付ける一方、同じ呼び出しの中の別の処理が「再生中でない」と判定して動き、両方が重なった。条件によっては重ならないため見つかりにくい。印は最初に起きる呼び出しの中で待つ前に付ける（→ [EventAndTaskSemantics](EventAndTaskSemantics.md) の 7）。

## アンチパターン
- 「たまたま動いている」処理順に依存する（受信順は固定ではない）。
- `Sleep(0.0)` 後に対象の状態を再確認しない（その間に退出・状態変化している可能性がある）。

## 関連
- [TimerAndPlayable](TimerAndPlayable.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
- [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)
- [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)
