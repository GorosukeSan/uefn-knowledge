# 同フレームの処理順と Sleep の使い分け

> 要約: HUDを隠したはずなのに表示されたまま、という「同じフレームで打ち消し合う」問題で困ったときのページです。後から確定させたい側は`Sleep(0.0)`で1フレーム遅らせて、状態を確かめ直してから適用します。Sleepを分割して待つと数フレームずつ遅れる点も紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00）

## どんなときに困るのか
リスポーンや強制移動、状態IDの変化、退出処理のような全体への通知は、複数のcomponentが受け取ります。同じフレームで片方が「戻し」、もう片方が「隠す」を行うと、処理の順番しだいで「隠す」が消されてしまいます。順番は保証されていません。

インベントリや装備の通知の中でcomponentを付け替える場合も同じです。報酬付与（同じイベントを受ける別の処理）が終わる前に所持数を読む場合も、数が合わなくなります。

もう1つ、`Sleep(T)`は指定した時間の後の「フレーム」で戻ります。そのため`Sleep(1.0)`を5回と`Sleep(5.0)`を1回では、前者の方が数フレーム遅くなります。`Sleep(5.0)`で待つ側の終了処理によって1秒ずつ数える側が打ち切られて、最後のカウント0の表示が届かない、ということが起きるかもしれません（コードを読んで推定した内容で、UEFNではまだ確認していません）。

### 1. 後勝ちさせたい処理は`Sleep(0.0)`の後に確かめ直して適用する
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

`Sleep(0.0)`は次のtick（フレーム、更新）まで待ちます。前後で`GetSimulationElapsedTime()`を比べると約0.033秒増えるので、30Hzの1tick分です。

ただし、待っている間に状態が変わっているかもしれません。`Sleep(0.0)`の後の確かめ直しは、必ずセットにしてください。上の例では、待っている間にエリアから出ていないかをもう一度見ています。

`Sleep`の値には特別な意味を持つものもあります。`0.0`は次のtick、`Inf`はキャンセルされるまでずっと待つ（raceの「勝たない側」用）、負の値は譲らずにすぐ終わる（待つかどうかを値で切り替えたいとき）です。

### 2. 通知のハンドラの中で、通知元の構造を変えない
インベントリや装備の変更通知の中でcomponentを付け替えるような操作は、1フレーム待ってから行いましょう。

### 3. 最後の値は、正常に終わったときに1回だけ送る
カウントダウンの「0」のような最後の状態を、分割して待つループに任せないでください。処理が正常に終わったときのコールバックで1回だけ送ります。中断（Abort）の場合は送りません。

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

### 4. `Sleep(Inf)`の後には進まない
ログや後片付けは、待機より前に書いておきましょう。

### 5. 公式ドキュメントによる補足
`GetSecondsSinceEpoch()`は、1つのトランザクションの中では固定の値になります。v43で入った`SecondsSinceEpochClock.GetSeconds()`も同じ値です。同じ関数の中では差が0で、`Sleep(0.5)`を挟むと約0.5増えます。

そのため、同じトランザクションの中で2回呼んでも処理時間は測れません。クールダウンの判定を2回すると、2回目は必ず拒否されます。使うには`using { /Verse.org/Verse }`が必要です。

経過時間は`GetSimulationElapsedTime()`で測ってください。一時停止や倍速が必要なラウンド内の時間は、v43の`timer`でも数えられます（`@experimental`。→ [TimerAndPlayable](TimerAndPlayable.md)）。処理時間を測りたい場合は、`profile("タグ"):`で式を囲みます。式の値はそのまま返り、実行時間がログに出ます。

また、キャンセルはsuspension pointでしか効きません。長いループには`Sleep(0.0)`を挟んであげましょう（→ [ConcurrencyRules](ConcurrencyRules.md)の8）。

### 6. 毎フレームの処理を軽くする形
毎フレーム動く処理が重くなってきたら、次の形を試してみてください（ビルドが通ることだけ見た形で、性能はまだ測っていません）。

| よくある形 | 軽くする形 |
|---|---|
| 多数の物の位置を、人数分・毎フレーム読み直して配列を作り直す | フレームの初めに1回読んで使い回し、半径で先に絞る |
| `scene_event`の問い合わせを、相手がいなくても毎フレーム出す | いるときだけ、0.1〜0.2秒ごとにする |
| 線などのentityを毎フレーム探して書き換える | 覚えておき、端が一定以上（例えば3 cm）動いたときだけ書く |
| 変化が無くてもHUDを丸ごと送る | 差分があるときだけ送る（[03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)） |
| 多数のentityを毎フレーム動かす演出 | Niagara 1つにする（[03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)の6） |
| 敵などを同じフレームでまとめて出す | 1フレームに1体ずつ出す |

### 7. 一定間隔の処理は、実際に経過した時間で計算する
一定間隔で動かしているのに、加速の量へ別の間隔の時間を足すと、加減速が思った通りになりません。間隔の定数と、計算に使う時間は同じ値（か、実際に測った経過時間）にしましょう。

動きがガタつく場合は、同じ値を毎回書き込んでいないか、止まっている間も移動の命令をくり返していないかも見てください。

### 8. 排他にしたい状態の印は`Sleep(0.0)`の前に付ける
ある処理が`spawn`して`Sleep(0.0)`で1フレーム待ってから「再生中」の印を付けるとします。その間に、同じ呼び出しの中の別の処理が「再生中じゃない」と判定して動くと、両方が重なってしまいます。

条件によっては重ならないので、見つけにくいです。印は、最初に起きる呼び出しの中で、待つ前に付けてください（→ [EventAndTaskSemantics](EventAndTaskSemantics.md)の7）。

### 9. `Sleep`と`GetSimulationElapsedTime`はシーケンサーの時間拡張に影響される
シーケンサーで時間の進み方を変えている間は、`Sleep()`の待ち時間も`GetSimulationElapsedTime()`の進み方も変わります。0.5秒ごとの更新が、ログの上では1.0秒ごとに記録された例があります。これは2024-09時点の公開投稿の記録で、今の版ではまだ確認していません。

`GetSecondsSinceEpoch()`は世界時間なので影響を受けません。時間拡張を使う演出と並行して実時間で数えたい処理は、こちらの差で測ってください。両方の差を並べてログに出すと、時間拡張が効いているかも分かります。

## やりがちな失敗
「たまたま動いている」処理順に頼るのはやめておきましょう。受け取る順番は固定ではありません。`Sleep(0.0)`の後に状態を確かめ直さないと、その間に退出や状態の変化が起きている可能性があります。

## 確認したこと
- 確認済み（v43.00）: `Sleep(0.0)`の前後で経過時間が約0.033秒増えること。`SecondsSinceEpochClock.GetSeconds()`が同じトランザクションで固定になること。
- digestの説明: `Sleep`の特別な値（`0.0`、`Inf`、負の値）と、`Sleep(0.0)`の動き。
- 公式ドキュメント: 5の内容（一部はv43のdigestでも裏付け）。
- 未検証: Sleepの分割で最後の通知が届かなくなる例（コード読みからの推定）。6の形（ビルドのみで性能は未計測）。9の時間拡張の影響（2024-09時点の公開投稿の記録）。
- 片側だけ確認（v43.00〜v43.12）: 7（コード読みで原因を特定。実機での改善は未確認）と8（呼び出し順をコードで追跡）。

## 関連
- [TimerAndPlayable](TimerAndPlayable.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EventAndTaskSemantics](EventAndTaskSemantics.md)
- [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md)
- [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md)
