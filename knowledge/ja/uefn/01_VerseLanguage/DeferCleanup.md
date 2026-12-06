# defer による後片付けの一元化

> 要約: `defer:` はスコープを抜けるとき（正常終了・race で負けてキャンセル・component 除去・セッション終了）に実行される。ゲームループの終了処理、多重起動フラグの解除、表示の戻しを1か所にまとめるときに使う。ただし race の枝として呼んだ関数の defer が実行されなかった例があるので、外し忘れると困る後片付けは race の外に置く。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- 終了経路（クリア / 失敗 / 離脱 / セッション終了 / component を外す）ごとに後片付けを書くと漏れる。
- `OnSimulate` は component が外されたりセッションが終わるとキャンセルされるが、明示的な終了コールバックを書かないと見た目が残る（レーザーが消えない、点滅で消えたままになる等）。

## 解決策
### 1. 開始直後に defer を登録してから race する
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
（型チェック済み・v44.00）
どの経路で終わっても defer が走るので、終了処理が一元化される（race の枝として呼ばれる関数では実行されなかった例がある。→ 4）。

### 2. OnSimulate 冒頭の defer = component 除去・セッション終了時のフック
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
（型チェック済み・v44.00）
- defer は if の条件の中ではなく、条件が成り立ったあとの本体に書く（条件の中だと、失敗したときに登録ごと取り消される → 4）。
レーザーの Hide、生成したエンティティの `RemoveFromParent`、色の戻しなどに使う。検証はセッション中に component を外して確認する。

### 3. 段階内の状態フラグも defer で戻す
`set Running = true` の直後に `defer: set Running = false`。段階外からの通知（NPC 撃破など）を `Running?` で無視できる。

### 4. defer の公式ドキュメント上の仕様
- （公式ドキュメント）defer は関数ではなく**直近のスコープ**（if の分岐、for / loop の各反復、block、race / spawn の各枝）を抜けるときに実行される。複数あれば**後に書いたものから**（LIFO）実行される。
```verse
# 断片
Run()<suspends>:void =
    defer:
        Print("後に実行")
    defer:
        Print("先に実行")
    Sleep(1.0)
```
- （公式ドキュメント）return・race で負けたキャンセル・spawn したタスクのキャンセルでも実行される。取得した直後に解放の defer を書けば、タイムアウト側が勝っても解放される。
  - 要確認（公式ドキュメントでは実行される。v43.00 の実機では実行されなかった例。片側だけ確認）: `race` の枝として呼んだ関数（その中でさらに `race` で待っている）が、外側の `race` の別の枝が先に終わって止められたとき、その関数の頭で登録した defer が実行されなかった（defer の中の Print も出ず、後片付けもされなかった）。同じ処理の外側の `block:` の defer（race が終わって普通に抜けた側）は実行された。どこまでの形で起きるか（入れ子の深さ・枝が `<suspends>` の関数か）は未確認。
  - 当面の書き方: 外し忘れると困る後片付け（入力の割り当ての解除・カメラの外し・フラグの戻し）は、race の枝の中で取得して defer で戻すのではなく、race の外で取得し、race が終わって普通に抜けるスコープの defer か、race のあとの文で戻す。
- （公式ドキュメント）**囲む失敗コンテキストが失敗して巻き戻る場合、defer の登録自体が取り消され、実行されない**。後片付けの defer を if の条件や `<decides>` 関数の中に置かない。
- （公式ドキュメント）defer の中では suspends（Sleep など。3512）・失敗する式・`return`・break が書けず、空の defer もエラー。`<transacts>` の処理と `spawn` は書けるので、非同期の後片付けは defer の中から spawn する。
- 実行時エラー（オーバーフローなど）で処理が打ち切られたときに defer が走るかは未確認（未検証）。defer を「実行時エラーからの後片付け」の前提にしない。
```verse
# 断片
RunRound()<suspends>:void =
    defer:
        spawn{ FadeOutAndReset() }   # defer の中では待たない
    PlayRound()
```

## アンチパターン
- defer を race の後に書く（race 中にキャンセルされると登録されない）。登録は待機より前。
- 後片付けを正常終了の末尾にだけ書く。

## 関連
- [RaceSyncBranch](RaceSyncBranch.md)
- [ConcurrencyRules](ConcurrencyRules.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
