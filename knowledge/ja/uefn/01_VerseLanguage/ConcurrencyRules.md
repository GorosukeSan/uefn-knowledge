# 並行処理の規則（race / rush / sync / branch / spawn とキャンセル）

> 要約: raceやrushで先に終わらなかった処理が止まらない、保存処理が途中で消える、`return`で思わぬ所から抜けた、というときに読む、並行処理の選び方を紹介します。
> 対象: UEFN v43.00

## つまずきやすいところ

raceとrushはキーワード1つの違いですが、先に終わらなかった処理の扱いが逆です。また、branchで始めた保存処理は、branchを書いた関数や呼び出し元のタスクが終わったときに、途中でキャンセルされることがあります。

中断点の無い長いループは、キャンセルしても最後まで走ります。raceなどの中に書いた`return`が、その処理だけでなく関数全体から戻ることもあります。実装の形は[race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)にまとめています。

## 規則

### 1. 式ごとの性質

| 式 | 完了の条件 | 他の処理 / タスク | 結果 |
|---|---|---|---|
| `sync` | すべての処理が終わる | — | 記述順のタプル（完了順ではありません） |
| `race` | どれか1つが終わる | 実行中の処理はキャンセルし、未開始の処理は開始しません | 先に終わった処理の値（型は共通スーパータイプ） |
| `rush` | どれか1つが終わる | キャンセルしません（rushを書いた側の非同期処理が終わるまで続きます） | 先に終わった処理の値 |
| `branch` | すぐ戻る | 呼び出し元のタスクが終わる・止められるとキャンセル。関数が終わったときの動きは「Verse VMを使用」で変わります（5） | なし |
| `spawn` | すぐ戻る | 呼び出し元が終わっても続きます | `task(t)` |

### 2. raceが終わるとき

中に並べた処理は、上から順に始まります。ある処理が中断せずに終わると、その場でraceが終わり、後ろの処理は1行も実行されません。raceが終わった時点で実行中だった処理は、次の中断点まで進んでからキャンセルされます。

以前は、Verse VMを使わない場合に、後ろの処理も最初の中断点まで実行されていました。今は、Verse VMを使う場合も使わない場合も開始されません。「どの処理も冒頭は必ず実行される」という前提でコードを書かないようにしてください。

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

    # 戻り値の型 ?int を書くので、両方の処理の値が ?int にそろう
    WaitValue(Source:event(int), Limit:float)<suspends>:?int =
        race:
            block:
                Value := Source.Await()   # option{} は失敗コンテキストなので、suspends をその中で呼ばない（3512）
                option{Value}
            block:
                Sleep(Limit)
                false
```

時間切れつきで答えを待つ関数です。片方の処理が`option{V}`、もう片方が`false`を返すと、型を書かない場合は`comparable`まで広がってしまいます。すると`?`で取り出せなくなり、"No overload of operator'?'"になります。戻り値の型は`?t`と書いてあげましょう。

### 4. syncは中断する可能性がある処理が2つ以上必要

中断する可能性がある処理が1つしかないsyncは3538になります。中断しない式を混ぜるのは大丈夫です。

### 5. branchとspawnが動き続ける期間

関数の終わりより長く続けたい処理は`spawn`、関数の中だけで並べたい処理は`branch`で始めます。branchを書いた関数が先に終わったときの動きは、セッション オプションの「Verse VMを使用」で変わります（v44.10）。

| 場面 | オフ | オン |
|---|---|---|
| branchを書いた関数が終わった | 止まる | 呼び出し元のタスクが続く間は動き続ける |
| 呼び出し元のタスクが終わった、`race`で先に別の処理が終わった | 止まる | 止まる |
| branchの代わりに`spawn`で始めた | 最後まで続く | 最後まで続く |

止まるときは、どちらの設定でも中のdeferが実行されます。

どちらでも同じに動くように、関数の終わりで止まる前提にも、続く前提にも頼らないでください。決まったところで止めたい場合は、branchを書いた関数ごと`race`に入れます。セーブや送信のように最後までやり切りたい処理は、`spawn`で始めます。

`spawn`は、`<suspends>`の付いていない関数や、指定子の無いコンストラクタの中にも書けます。`<transacts>`の関数や、モジュール直下の定数の初期値（`T:task(void) = spawn{W()}`）では3512です（[spawn](../../verse-language/spawn.md)）。本体は`<suspends>`の呼び出しでないといけません。`<decides>`の関数を直接spawnすると3511と3538になるので、suspendsのラッパーの中で`if`で処理してから、そのラッパーをspawnします。

`<suspends>`の付いていない関数からも、spawnを使えば非同期処理を始められます。失敗する可能性がある式を、ifの条件に書けば使えるのと同じです。spawnを使わずに`Sleep` / `Await` / `race` / `branch`などを直接書くと、v44.10の型チェッカーでは3512になります。

ちなみに、spawnの本体は、最初の待機まではその場で走ってから呼び出し元に戻ります（[spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)の4）。

パラメトリックな（型パラメータを取る）`<suspends>`関数を`spawn`で呼んだときの不具合は、リリースノートによるとv44.00で修正されています。

branchの本体に`return`や`break`を書くと3556になります。branchの中から、外側のループや関数を抜けることはできません。

### 6. ループの本体にrush / branchを直接書けない

裏で動くタスクが際限なく増えるのを防ぐため、3552になります。中身を`<suspends>`の関数に切り出して、ループからはその関数を呼んでください。

### 7. race・syncなどの中のreturn / break

ビルドの結果は、書いた場所で分かれます。

| 書き方 | v43.00の結果 |
|---|---|
| `race` / `sync` / `rush`の中に直接書いた`return` | 通ります |
| `race`が関数の最後の式（raceの値がそのまま戻り値になる形）で、その中に`return` | 3534の`return must not occur as a subexpression of another return` |
| `sync`の中の処理で`return`したあとに式がある | 警告2000（到達しないコード） |
| `branch`の中の`return` / `break` | 3556の`return and break are disallowed in branch` |
| `loop`の中の`race`に書いた`break` | 3581の`break is not in a breakable context`（raceなどの並行処理の式の中は、loopの外として扱われます） |

raceなどの中に直接書いた`return`は、並行処理を途中でやめて、それを書いた関数から戻ります。始まっていた処理のdeferは実行され（Verse VMを使わないセッションでの例外は[deferによる後片付けの一元化](DeferCleanup.md)の4）、未開始の処理は飛ばされ、raceなどより後ろのコードも実行されません。UEFNの外のVerse実行環境でraceの中から`return`すると、この通りの動きになりました。

一方、raceなどの中から呼んだ関数の`return`は、その関数から戻るだけで、raceなどはそのまま続きます。

raceなどの中から、外側のloopを抜けることはできません。抜けたい場合は、結果の値（raceなら先に終わった処理の値）を受け取ってから、raceなどの外で`break`してください。

raceなどの中には`return`や`break`を書かず、結果を受けて外で分岐するのがオススメです。3534や3581を避けられますし、読みやすくもなります。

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
            if (Stopped?) then break   # race の中ではなく外で抜ける
            Print("1 秒経過")
        Print("止まった")
```

loopの中でraceの結果を見て抜ける形です。raceの中ではbreakせず、外で`if (Stopped?)`を確認しています。

### 8. キャンセルが効くのは中断点だけ

キャンセルが確認されるのは、中断点（`Sleep`、suspends関数の呼び出し、`race`・`sync`などの開始と終了、`Await`で待っている間）だけです。中断点の無いforループは、キャンセルされても最後まで走ります。長い処理はループの中に`Sleep(0.0)`を入れてあげましょう。他のタスクに実行を譲る意味もあります。

キャンセルは親から子へ伝わっていきます。キャンセルされた処理でもdeferは実行されます。ただし、Verse VMを使わないセッションでは、同じ関数の`race`・`sync`・`rush`で待っている間に止められると実行されません（[deferによる後片付けの一元化](DeferCleanup.md)の4）。

`Sleep(0.0)`は次のtickまで待ちます（[同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)）。また、`loop`には待機か`break` / `return`が1つは必要で、無いと3579（待機の無い無限ループ）になります。

### 9. 失敗コンテキストとsuspendsは混ぜられない

`<suspends>`と`<decides>`は同じ関数に付けられません（3656）。判定は`<decides>`の関数に切り出して、suspends関数の中で`if (Check[X])`と呼びます。

失敗コンテキストの中では、suspends関数も呼べません。`if (V := AsyncGet()?)`は3512になります。先に`R := AsyncGet()`で受け取ってから、`if (V := R?)`としてください。

### 10. `Err()`は回復できない実行時エラー

`Err("msg")`はただの失敗ではなく、回復できない実行時エラーです。digestの説明は「Halts the Verse runtime」（Verseランタイムを止める）です。spawnしたタスクの中で呼んでも、そのタスクだけでは済みません。

v44.10のセッションで、spawnしたタスクの中で`Err()`を呼ぶと、呼び出し元と、同じデバイスから先にspawnしていた別のタスクも、`defer`を実行せずに止まりました。別のcomponentと別のデバイスのループは、エラーのダイアログを閉じるまで動いていました。ダイアログで［はい］を押すと、ゲームが終わります。

実行時エラーで止まる範囲は、場合によって違います。公式ドキュメントでは、止まるのはエラーが起きたデバイスのVerseで、ほかのデバイスは動き続けることがあり、この動きは今後変わる可能性がある、と説明されています。一方、v43.12で会話のAIに使えない型を渡したときは、セッションのVerseがすべて止まりました（[AIのNPCと会話](../04_Gameplay_Platform/ConversationsAndPersonaNpc.md)）。ほかのデバイスが動き続ける前提では書かないようにしましょう。

出典: https://dev.epicgames.com/documentation/fortnite/technical-performance-in-fortnite

本番では使わない設計にして、使う場合はメッセージで原因を追えるようにしておきましょう（[成否と理由の返し方](OutcomeTypes.md)の5）。

## やってしまいがちな書き方

終わらない処理をrushの中に入れる、必ず終わらせたい処理をbranchで始める、重いforループをraceの中に入れて「時間切れで止まるはず」と考える。どれも先ほどの規則に引っかかります。

raceなどの中の`return`で「その処理だけ終わる」と思ってしまうことや、loopの中のraceで`break`してloopを抜けようとすること（3581）にも気を付けてください。

## 関連
- [race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)
- [spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)
- [deferによる後片付けの一元化](DeferCleanup.md)
- [同フレームの処理順とSleepの使い分け](FrameTimingAndSleep.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
- [成否と理由の返し方](OutcomeTypes.md)
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
