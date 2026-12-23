# defer による後片付けの一元化

> 要約: クリアや離脱、セッション終了のたびにレーザーやフラグが戻らずに残ってしまう、というときに使う`defer:`での後片付けを紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 後片付けが漏れるとき

クリア、失敗、離脱、セッション終了、componentを外す、と終わり方ごとに後片付けを書くと、どこかで漏れます。`OnSimulate`はcomponentが外されたりセッションが終わるとキャンセルされますが、終了時の処理を明示的に書かないと、レーザーが消えなかったり、点滅で消えたままになったりします。

`defer:`は、スコープを抜けるときに実行されます。正常終了でも、raceで負けたキャンセルでも、componentの除去やセッション終了でも同じです。ゲームループの終了処理や多重起動フラグの解除、表示を戻す処理を、1か所にまとめられます。

ただし、raceの枝として呼んだ関数の`defer`が実行されなかったことがあります。外し忘れると困る後片付けは、raceの外に置いてください（4で説明します）。

## 使い方

### 1. 開始直後にdeferを登録してからraceする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

challenge_component<public> := class<final_super>(component):
    # 挑戦を受け付ける側（ボタンの処理など）が Signal する
    ChallengeRequested<public>:event(agent) = event(agent){}
    # 挑戦者が抜けたことを知らせる側が Signal する
    ChallengerLeft<public>:event(agent) = event(agent){}
    # 挑戦中だけ値が入る。外からの通知はこれが空なら無視する
    var Challenger<private>:?agent = false

    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := ChallengeRequested.Await()
            RunGame(Agent)

    RunGame(Agent:agent)<suspends>:void =
        set Challenger = option{Agent}
        defer:                          # 待つ前に登録する。クリア・離脱・キャンセルのどれで抜けても走る
            ShowStatus("")
            set Challenger = false
        ShowStatus("挑戦中")
        race:
            RunGameBody()
            AwaitChallengerLeft(Agent)

    RunGameBody()<suspends>:void =
        Sleep(30.0)

    AwaitChallengerLeft(Agent:agent)<suspends>:void =
        loop:
            Left := ChallengerLeft.Await()
            if (Left = Agent):
                break

    ShowStatus(Text:string):void =
        Print(Text)
```

挑戦中の表示を出して、クリアか離脱のどちらかを待つcomponentです。どちらの道で抜けても、`defer`が表示を消して`Challenger`を空に戻します。待つ前に登録しているので、途中でキャンセルされても大丈夫です。

### 2. OnSimulate冒頭のdefer = component除去・セッション終了時のフック

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 同じ entity の mesh を点滅させる component
blink_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            defer:
                set Mesh.Visible = true   # component が外されたら、見える状態に戻す
            loop:
                set Mesh.Visible = false
                Sleep(0.5)
                set Mesh.Visible = true
                Sleep(0.5)
```

点滅しているmeshが、消えた状態のまま残らないように、外されたら見える状態に戻します。`defer`は、ifの条件の中ではなく、条件が成り立ったあとの本体に書いてください。条件の中に書くと、失敗したときに登録ごと取り消されます。

レーザーのHide、生成したエンティティの`RemoveFromParent`、色を戻す処理などに使えます。確かめるときは、セッション中にcomponentを外してみてください。

### 3. 段階内の状態フラグもdeferで戻す

`set Running = true`のすぐ後に、`defer: set Running = false`を置きます。段階の外から来る通知（NPCの撃破など）は、`Running?`を見て無視できます。

### 4. deferの公式ドキュメント上の仕様

```verse
# 断片
Run()<suspends>:void =
    defer:
        Print("後に実行")
    defer:
        Print("先に実行")
    Sleep(1.0)
```

`defer`が実行されるのは、関数ではなく直近のスコープを抜けるときです。ifの分岐、forやloopの1回ごと、`block`、raceやspawnの各枝がそれぞれのスコープになります。複数ある場合は、後に書いたものから実行されます。

returnでも、raceで負けたキャンセルでも、spawnしたタスクのキャンセルでも実行されます。そのため、何かを取得した直後に解放の`defer`を書けば、時間切れ側が勝っても解放されます。

ただし、ここには注意があります。公式ドキュメントでは実行されるはずなのに、実機では実行されなかったことがあります。`race`の枝として呼んだ関数（その中でさらに`race`で待っている）が、外側の別の枝が先に終わって止められたときです。関数の頭の`defer`が動かず、中のPrintも出ませんでした。同じ処理の外側の`block:`の`defer`（raceが終わって普通に抜けた側）は動きました。

どこまでの形で起きるか（入れ子の深さや、枝が`<suspends>`の関数かどうか）は、まだ分かっていません。入力の割り当ての解除、カメラの外し、フラグの戻しのような外し忘れると困るものは、raceの枝の中で取得して`defer`で戻す形を避けましょう。raceの外で取得して、raceが終わって普通に抜けるスコープの`defer`か、raceの後の文で戻します。

また、囲んでいる失敗コンテキストが失敗して巻き戻ると、`defer`の登録そのものが取り消されます。後片付けの`defer`は、ifの条件や`<decides>`の関数の中には置かないでください。

`defer`の中には、Sleepなどの待つ処理（3512）、失敗する可能性がある式、`return`、breakは書けません。空の`defer`もエラーです。`<transacts>`の処理と`spawn`は書けるので、時間のかかる後片付けは中から`spawn`してあげます。

```verse
# 断片
RunRound()<suspends>:void =
    defer:
        spawn{ FadeOutAndReset() }   # defer の中では待たない
    PlayRound()
```

オーバーフローなどの実行時エラーで処理が打ち切られたときに`defer`が走るかは、まだ確認していません。実行時エラーからの後片付けを`defer`に任せる設計はしないでください。

## やってしまいがちな書き方

`defer`をraceの後ろに書くと、raceの途中でキャンセルされたときに登録されません。登録は待つ処理より前にしてください。後片付けを正常終了の末尾にだけ書くのも、ほかの終わり方で漏れます。

## 確認したこと
- 公式ドキュメントで確認: 節1から節4の`defer`の仕様。
- 要確認・片側だけ確認（v43.00の実機）: raceの枝として呼んだ関数の`defer`が実行されなかったこと。公式ドキュメントとは違う結果で、起きる条件は未確認です。
- 未検証: 実行時エラーで打ち切られたときに`defer`が走るかどうか。

## 関連
- [RaceSyncBranch](RaceSyncBranch.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
