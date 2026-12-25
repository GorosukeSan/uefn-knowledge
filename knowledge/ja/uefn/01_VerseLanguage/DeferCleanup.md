# defer による後片付けの一元化

> 要約: クリアや離脱、セッション終了のたびにレーザーやフラグが戻らずに残ってしまう、というときに使う`defer:`での後片付けを紹介します。
> 対象: UEFN v44.10

## 後片付けが漏れるとき

クリア、失敗、離脱、セッション終了、componentを外す、と終わり方ごとに後片付けを書くと、どこかで漏れます。`OnSimulate`はcomponentが外されたりセッションが終わるとキャンセルされますが、終了時の処理を明示的に書かないと、レーザーが消えなかったり、点滅で消えたままになったりします。

`defer:`は、スコープを抜けるときに実行されます。正常終了でも、`race`で別の処理が先に終わってキャンセルされたときでも、componentの除去やセッション終了でも同じです。ゲームループの終了処理や多重起動フラグの解除、表示を戻す処理を、1か所にまとめられます。

ただし、Verse VMを使わないセッションでは、`defer`と同じ関数の中の`race`・`sync`・`rush`で待っている間に外から止められると、その`defer`は実行されません。`race`は別の関数に分けてください（4で説明します）。

## 使い方

### 1. 開始直後にdeferを登録してからraceする

（型チェック済み・v44.10）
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
        defer:                          # 待つ前に登録する。クリア・離脱・キャンセルのどれで抜けても実行される
            ShowStatus("")
            set Challenger = false
        ShowStatus("挑戦中")
        AwaitGameEnd(Agent)

    # race は defer と別の関数に置く
    AwaitGameEnd(Agent:agent)<suspends>:void =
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

挑戦中の表示を出して、クリアか離脱のどちらかを待つcomponentです。どちらで終わっても、`defer`が表示を消して`Challenger`を空に戻します。`race`を`AwaitGameEnd`に分けているのは、componentが外されて途中で止められたときにも、`RunGame`の`defer`が実行されるようにするためです。

### 2. OnSimulate冒頭のdefer = component除去・セッション終了時に呼ばれる処理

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

ここの待ちは`Sleep`だけなので、同じ関数に`defer`を置けます。`race`や`sync`で待つ場合は、待つ所を別の関数に分けてください。

レーザーのHide、生成したエンティティの`RemoveFromParent`、色を戻す処理などに使えます。確かめるときは、セッション中にcomponentを外してみてください。

### 3. ゲームの段階ごとの状態フラグもdeferで戻す

`set Running = true`のすぐ後に、`defer: set Running = false`を置きます。その段階が終わった後に来る通知（NPCの撃破など）は、`Running?`を見て無視できます。

### 4. deferの公式ドキュメント上の仕様

```verse
Run()<suspends>:void =
    defer:
        Print("後に実行")
    defer:
        Print("先に実行")
    Sleep(1.0)
```

`defer`が実行されるのは、関数ではなく直近のスコープを抜けるときです。ifの分岐、forやloopの1回ごと、`block`、raceの中のそれぞれの処理、spawnの中身が、それぞれのスコープになります。複数ある場合は、後に書いたものから実行されます。

returnでも、raceで別の処理が先に終わってキャンセルされたときでも、spawnしたタスクのキャンセルでも実行されます。そのため、何かを取得した直後に解放の`defer`を書けば、時間切れの処理が先に終わっても解放されます。

ただし、Verse VMを使わないセッション（BPVM）では、違う動きをします。止められたときに待っていた場所で、`defer`が実行されるかどうかが変わります（v44.10）。

| 止められたときに待っていた場所 | Verse VMを使わない | Verse VMを使う |
|---|---|---|
| `defer`と同じ関数に書いた`Sleep` | 実行される | 実行される |
| 呼び出した別の関数の中 | 実行される | 実行される |
| `defer`と同じ関数に書いた`race`・`sync`・`rush` | **実行されない** | 実行される |

外側の`race`で別の処理が先に終わったときも、entityがシーンから外されて`OnSimulate`が止められたときも同じです。`race`が終わった後の`Sleep`で止められた場合は、実行されます。

入力の割り当ての解除、カメラの取り外し、フラグを戻す処理のような、忘れると困るものは、`defer`を書いた関数に`race`を直接書かないようにしましょう。1のサンプルのように、`race`だけを別の関数に出して、`defer`を書いた関数から呼びます。

また、囲んでいる失敗コンテキストが失敗してロールバックされると、`defer`の登録そのものが取り消されます。後片付けの`defer`は、ifの条件や`<decides>`の関数の中には置かないでください。

`defer`の中には、Sleepなどの待つ処理（3512）、失敗する可能性がある式、`return`、breakは書けません。空の`defer`は、警告（2001）が出るだけでビルドは通るので、中身のインデントを忘れたときは気を付けてください。`<transacts>`の処理と`spawn`は書けるので、時間のかかる後片付けは中から`spawn`してあげます。

```verse
RunRound()<suspends>:void =
    defer:
        spawn{ FadeOutAndReset() }   # defer の中では待たない
    PlayRound()
```

オーバーフローなどの実行時エラーで処理が打ち切られたときの後片付けは、`defer`に任せないでください。

## やってしまいがちな書き方

`defer`をraceの後ろに書くと、raceの途中でキャンセルされたときに登録されません。登録は待つ処理より前にしてください。後片付けを正常終了の末尾にだけ書くのも、ほかの終わり方で漏れます。

## 関連
- [race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)
- [並行処理の規則](ConcurrencyRules.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
