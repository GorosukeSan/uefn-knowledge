# 並行処理の規則（race / rush / sync / branch / spawn とキャンセル）

> 要約: 負けた枝が止まらない、保存処理が途中で消える、`return`で思わぬ所から抜けた、というときに読む、並行処理の選び方を紹介します。
> 対象: UEFN v43.00

## つまずきやすいところ

raceとrushはキーワード1つの違いですが、負けた枝の扱いが逆です。また、branchで始めた保存処理は、branchを書いた関数や呼び出し元のタスクが終わったときに、途中でキャンセルされることがあります。

中断点の無い長いループは、キャンセルしても最後まで走ります。並行式の枝に書いた`return`が、その枝だけでなく関数全体から戻ることもあります。実装の形は[race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)にまとめています。

## 規則

### 1. 式ごとの性質

| 式 | 完了の条件 | 他の枝 / タスク | 結果 |
|---|---|---|---|
| `sync` | 全部の枝 | — | 記述順のタプル（完了順ではありません） |
| `race` | 最初の枝 | 実行中の枝はキャンセル、未開始の枝は開始しません | 勝った枝の値（型は共通スーパータイプ） |
| `rush` | 最初の枝 | キャンセルしません（囲む非同期コンテキストが終わるまで走ります） | 最初の枝の値 |
| `branch` | すぐ戻る | 呼び出し元のタスクが終わる・止められるとキャンセル。関数が終わったときの動きは「Verse VMを使用」で変わります（5） | なし |
| `spawn` | すぐ戻る | 生成元より長く生きます | `task(t)` |

### 2. raceの決着

枝は上から順に始まります。ある枝が中断せずに終わると、その場で決着して、後ろの枝は1行も実行されません。決着の時点で実行中だった枝は、次の中断点まで進んでからキャンセルされます。

BPVMでは後ろの枝も最初の中断点まで走っていましたが、今はVerse VMでもBlueprint VMでも開始されません。「全部の枝の冒頭は必ず走る」という前提でコードを書かないようにしてください。

待つはずの関数がすぐ終わって、race全体が一瞬で終わる事故はこれが原因です（対策は[race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)の1）。

### 3. raceの結果型

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

answer_wait_component<public> := class<final_super>(component):
    # 答える側が Signal する
    AnswerEvent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        Result := WaitValue(AnswerEvent, 10.0)
        if (Answer := Result?):          # 時間内に来たときだけ値を取り出せる
            Print("答え: {Answer}")
        else:
            Print("時間切れ")

    # 戻り値の型 ?int を書くので、両方の枝の値が ?int にそろう
    WaitValue(Source:event(int), Limit:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()   # option{} は失敗コンテキストなので、suspends をその中で呼ばない（3512）
                option{Value}
            block:
                Sleep(Limit)
                false
```

時間切れつきで答えを待つ関数です。片方の枝が`option{V}`、もう片方が`false`を返すと、型を書かない場合は`comparable`まで広がってしまいます。すると`?`で取り出せなくなり、"No overload of operator'?'"になります。戻り値の型は`?t`と書いてあげましょう。

### 4. syncは中断し得る枝が2つ以上必要

中断する可能性がある枝が1つしかないsyncは3538になります。中断しない式を混ぜるのは大丈夫です。

### 5. branchとspawnの生存期間

関数の終わりより長く続けたい処理は`spawn`、関数の中だけで並べたい処理は`branch`で始めます。branchを書いた関数が先に終わったときの動きは、セッション オプションの「Verse VMを使用」で変わります（v44.10）。

| 場面 | オフ | オン |
|---|---|---|
| branchを書いた関数が終わった | 止まる | 呼び出し元のタスクが続く間は動き続ける |
| 呼び出し元のタスクが終わった、`race`で負けた | 止まる | 止まる |
| branchの代わりに`spawn`で始めた | 最後まで続く | 最後まで続く |

止まるときは、どちらの設定でも中のdeferが実行されます。

どちらでも同じに動くように、関数の終わりで止まる前提にも、続く前提にも頼らないでください。決まったところで止めたい場合は、branchを書いた関数ごと`race`に入れます。セーブや送信のように最後までやり切りたい処理は、`spawn`で始めます。

`spawn`は即時関数やコンストラクタ、モジュールの初期化の中にも書けます。ただし、本体は`<suspends>`の呼び出しでないといけません。`<decides>`の関数を直接spawnすると3511と3538になるので、suspendsのラッパーの中で`if`で処理してから、そのラッパーをspawnします。

spawnはsuspendsを、ifの条件は失敗を吸収してくれます。即時関数から非同期処理を始められるのはこのためです。即時の文脈に`Sleep` / `Await` / `race` / `branch`などを直接書くと、v44.10の型チェッカーでは3512になります。

ちなみに、spawnの本体は、最初の待機まではその場で走ってから呼び出し元に戻ります（[spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)の4）。

パラメトリックな（型パラメータを取る）`<suspends>`関数を`spawn`で呼んだときの不具合は、リリースノートによるとv44.00で修正されています。

branchの本体に`return`や`break`を書くと3556になります。branchの中からは、外側の制御の流れに触れないようにしましょう。

### 6. ループの本体にrush / branchを直接書けない

背景で走るタスクが際限なく増えるのを防ぐため、3552になります。中身を`<suspends>`の関数に切り出して、ループからはその関数を呼んでください。

### 7. 並行式の中のreturn / break

ビルドの結果は、枝の種類で分かれます。

| 書き方 | v43.00の結果 |
|---|---|
| `race` / `sync` / `rush`の枝に直接書いた`return` | 通ります |
| `race`が関数の最後の式（raceの値がそのまま戻り値になる形）で、その枝に`return` | 3534の`return must not occur as a subexpression of another return` |
| `sync`の枝で`return`したあとに式がある | 警告2000（到達しないコード） |
| `branch`の中の`return` / `break` | 3556の`return and break are disallowed in branch` |
| `loop`の中の`race`の枝に書いた`break` | 3581の`break is not in a breakable context`（並行式の枝はloopの外扱いです） |

枝に直接書いた`return`は、並行式を放り出して、囲んでいる関数から戻ります。始まっていた枝のdeferは実行され（Verse VMを使わないセッションでの例外は[deferによる後片付けの一元化](DeferCleanup.md)の4）、未開始の枝は飛ばされ、並行式より後ろのコードも実行されません。UEFNの外のVerse実行環境でraceの枝から`return`すると、この通りの動きになりました。

一方、枝から呼んだ関数の中の`return`は、その関数から戻るだけで、並行式はそのまま続きます。

並行式の枝から、loopを抜けることはできません。抜けたい場合は、枝の結果（raceの勝者の値など）を受け取ってから、並行式の外で`break`してください。

枝には`return`や`break`を書かず、結果を受けて外で分岐するのがオススメです。3534や3581を避けられますし、読みやすくもなります。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

ticker_component<public> := class<final_super>(component):
    # 止める側が Signal する
    StopEvent<public>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        loop:
            Stopped := race:
                block:
                    StopEvent.Await()
                    true
                block:
                    Sleep(1.0)
                    false
            if (Stopped?) then break   # 枝の中ではなく race の外で抜ける
            Print("1 秒経過")
        Print("止まった")
```

loopの中でraceの結果を見て抜ける形です。枝の中ではbreakせず、raceの外で`if (Stopped?)`を確認しています。

### 8. キャンセルは協調的

キャンセルが確認されるのは、中断点（`Sleep`、suspends関数の呼び出し、構造化並行式への出入り、`Await`で待っている間）だけです。中断点の無いforループは、キャンセルされても最後まで走ります。長い処理はループの中に`Sleep(0.0)`を入れてあげましょう。他のタスクに実行を譲る意味もあります。

キャンセルは親から子へ伝わっていきます。キャンセルされた枝でもdeferは実行されます。ただし、Verse VMを使わないセッションでは、同じ関数の`race`・`sync`・`rush`で待っている間に止められると実行されません（[deferによる後片付けの一元化](DeferCleanup.md)の4）。

`Sleep(0.0)`は次のtickまで待ちます（[同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)）。また、`loop`には待機か`break` / `return`が1つは必要で、無いと3579（無限の即時ループ）になります。

### 9. 失敗コンテキストとsuspendsは混ぜられない

`<suspends>`と`<decides>`は同じ関数に付けられません（3656）。判定は`<decides>`の関数に切り出して、suspends関数の中で`if (Check[X])`と呼びます。

失敗コンテキストの中では、suspends関数も呼べません。`if (V := AsyncGet()?)`は3512になります。先に`R := AsyncGet()`で受け取ってから、`if (V := R?)`としてください。

### 10. `Err()`は回復できない実行時エラー

`Err("msg")`はただの失敗ではなく、回復できない実行時エラーです。digestの説明は「Halts the Verse runtime」（Verseランタイムを止める）です。spawnしたタスクの中で呼んでも、そのタスクだけでは済みません。

v44.10のセッションで、spawnしたタスクの中で`Err()`を呼ぶと、呼び出し元と、同じデバイスから先にspawnしていた別のタスクも、`defer`を実行せずに止まりました。別のcomponentと別のデバイスのループは、エラーの窓を閉じるまで動いていました。窓で［はい］を押すと、ゲームが終わります。

実行時エラーで止まる範囲は、場合によって違います。公式ドキュメントでは、止まるのはエラーが起きたデバイスのVerseで、ほかのデバイスは動き続けることがあり、この動きは今後変わる可能性がある、と説明されています。一方、v43.12で会話のAIに使えない型を渡したときは、セッションのVerseがすべて止まりました（[AIのNPCと会話](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)）。ほかのデバイスが動き続ける前提では書かないようにしましょう。

出典: https://dev.epicgames.com/documentation/fortnite/technical-performance-in-fortnite

本番では使わない設計にして、使う場合はメッセージで原因を追えるようにしておきましょう（[成否と理由の返し方](OutcomeTypes.md)の5）。

## やってしまいがちな書き方

終わらない処理をrushの枝に入れる、必ず終わらせたい処理をbranchで始める、重いforループをraceの枝に入れて「時間切れで止まるはず」と考える。どれも先ほどの規則に引っかかります。

枝の中の`return`で「その枝だけ終わる」と思ってしまうことや、loopの中のraceの枝で`break`してloopを抜けようとすること（3581）にも気を付けてください。

## 関連
- [race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)
- [spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)
- [deferによる後片付けの一元化](DeferCleanup.md)
- [同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
- [成否と理由の返し方](OutcomeTypes.md)
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
