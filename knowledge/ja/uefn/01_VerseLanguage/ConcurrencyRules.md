# 並行処理の規則（race / rush / sync / branch / spawn とキャンセル）

> 要約: `race` は決着した時点で未開始の枝を開始しない。`rush` は負けた枝をキャンセルしない。`branch` は囲む関数を抜けるとキャンセルされ、`spawn` は生き残る。キャンセルは suspension point でしか効かない。並行処理の構造を選ぶとき、早期 return やキャンセル後の後始末を書くときに参照する（実装パターンは [RaceSyncBranch](RaceSyncBranch.md)）。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 5 の 3556 と節 7 の表はビルドで確認（v43.00））

## 問題 / 背景
- race と rush はキーワード1つの違いだが、負けた枝の扱いが逆。
- branch で起動した保存処理が、囲む関数の終了で途中キャンセルされる。
- 中断点の無い長いループは、キャンセルされても最後まで走る。
- 並行式の枝の中の `return` が、見た目と違って関数全体から戻る。

## 解決策

### 1. 式ごとの性質（公式ドキュメント）
| 式 | 完了の条件 | 他の枝 / タスク | 結果 |
|---|---|---|---|
| `sync` | 全部の枝 | — | 記述順のタプル（完了順ではない） |
| `race` | 最初の枝 | 実行中の枝はキャンセル、**未開始の枝は開始しない** | 勝った枝の値（型は共通スーパータイプ） |
| `rush` | 最初の枝 | **キャンセルしない**（囲む非同期コンテキストが終わるまで走る） | 最初の枝の値 |
| `branch` | すぐ戻る | 囲む関数のスコープを抜けるとキャンセル | なし |
| `spawn` | すぐ戻る | 生成元より長く生きる | `task(t)` |

### 2. race の決着（公式ドキュメント）
- 枝は上から順に開始される。ある枝が中断せずに完了すると、その場で決着し、後ろの枝は1行も実行されない。決着の時点で実行中だった枝は、次の suspension point まで進んでからキャンセルされる。
- Blueprint VM（BPVM）では後ろの枝も最初の中断点までは走っていたが、現在は Verse VM でも Blueprint VM でも開始されない。「全部の枝の冒頭が必ず走る」前提のコードを書かない。
- 待機関数が即完了すると race 全体が即終了する事故は、この性質による（対策 → [RaceSyncBranch](RaceSyncBranch.md) の 1）。

### 3. race の結果型（公式ドキュメント）
枝の型が違うと最も具体的な共通スーパータイプになる。タイムアウトで一方が `option{V}`、もう一方が `false` を返すと、型を書かなければ `comparable` まで広がり、`?` で取り出せなくなる（"No overload of operator'?'"）。戻り値の型を `?t` と明示する。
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
（型チェック済み・v44.00）

### 4. sync は中断し得る枝が2つ以上必要（公式ドキュメント）
中断し得る枝が1つしかない sync は 3538。即時の式を混ぜるのは可。

### 5. branch と spawn の生存期間
- （公式ドキュメント）branch のタスクは、囲む関数のスコープを抜けた時点（正常終了・失敗・上位からのキャンセル）でキャンセルされ、defer だけが実行される。
- （公式ドキュメント）セーブや送信のように最後までやり切る必要がある処理は `spawn` で起動する。branch を spawn に書き換えると生存期間が変わる。
- （公式ドキュメント）`spawn` は即時関数・コンストラクタ・モジュール初期化の中でも書ける。ただし本体は `<suspends>` の呼び出しでなければならない。`<decides>` の関数を直接 spawn すると 3511 と 3538。失敗は suspends のラッパーの中で `if` で処理してから spawn する。
- spawn は suspends を、if の条件は失敗を吸収する。即時関数から非同期処理を起動できるのはこのため。即時文脈に `Sleep` / `Await` / `race` などを直接書くと 3522、`branch` を `<suspends>` 関数の本体以外に書くと 3530（いずれも未検証）。
- spawn の本体は最初の待機までその場で走ってから呼び出し元に戻る（確認済み（v43.00）→ [SpawnGenerationGuard](SpawnGenerationGuard.md) の 4）。
- `branch` の本体に `return` / `break` を書くと 3556（ビルドで確認（v43.00））。branch は「呼び出し元の寿命に縛られた spawn」として使い、外側の制御フローに触れない。

### 6. ループの本体に rush / branch を直接書けない（公式ドキュメント）
背景タスクが無制限に増えるのを防ぐため 3552。中身を `<suspends>` 関数に切り出し、ループからその関数を呼ぶ。

### 7. 並行式の中の return / break（ビルドで確認（v43.00））
ビルドでの結果は枝の種類で分かれる。
| 書き方 | v43.00 の結果 |
|---|---|
| `race` / `sync` / `rush` の枝に直接書いた `return` | 通る |
| ただし `race` が関数の**最後の式**（race の値がそのまま戻り値になる形）で、その枝に `return` | 3534 `return must not occur as a subexpression of another return` |
| `sync` の枝で `return` したあとに式がある | 警告 2000（到達しないコード） |
| `branch` の中の `return` / `break` | 3556 `return and break are disallowed in branch` |
| `loop` の中の `race` の枝に書いた `break` | 3581 `break is not in a breakable context`（並行式の枝は loop の外として扱われる） |
- 実行時の意味（公式ドキュメントの記述。実機では未検証）: 枝に直接書いた `return` は並行式を放棄して囲む関数から戻る。開始済みの枝の defer は実行され、未開始の枝は飛ばされ、並行式の後ろのコードも実行されない。
- 枝から**呼んだ関数の中**の `return` はその関数から戻るだけで、並行式は続く。
- loop を並行式の枝から抜けることはできない。抜けたい周回は、枝の結果値（race の勝者の値など）を受けてから、並行式の**外**で `break` する。
- 推奨: 並行式の枝には `return` / `break` を書かず、枝の結果値を受けて外で分岐する。3534 / 3581 を避けられ、読みやすくもなる。

loop の中で race の結果を見て抜ける（枝の中では break しない）:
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
（型チェック済み・v44.00）

### 8. キャンセルは協調的
- （公式ドキュメント）キャンセルが確認されるのは suspension point（`Sleep`、suspends 関数の呼び出し、構造化並行式への出入り、`Await` の待機中）だけ。中断点の無い for ループはキャンセルされても最後まで走る。長い処理はループの中に `Sleep(0.0)` を入れる（他のタスクに実行を譲る意味もある）。
- （公式ドキュメント）キャンセルは親から子へ連鎖する。キャンセルされた枝でも defer は実行される（→ [DeferCleanup](DeferCleanup.md)）。
- `Sleep(0.0)` は次の tick まで待つ（digest の説明。確認済み（v43.00）→ [FrameTimingAndSleep](FrameTimingAndSleep.md)）。
- `loop` には待機か `break` / `return` が1つ以上必要で、無いと 3579（無限の即時ループ）（未検証）。

### 9. 失敗コンテキストと suspends は混ぜられない（公式ドキュメント）
- `<suspends>` と `<decides>` は同じ関数に付けられない（3656）。判定を `<decides>` 関数に切り出し、suspends 関数の中で `if (Check[X])` と呼ぶ。
- 失敗コンテキストの中で suspends 関数は呼べない。`if (V := AsyncGet()?)` は 3512。先に `R := AsyncGet()` で受けてから `if (V := R?)`。

### 10. `Err()` は Verse ランタイムを止める
`Err("msg")` は失敗ではなく回復できない実行時エラーで、v43 digest の説明は「Verse ランタイムをエラーで止める（Halts the Verse runtime）」（digest の宣言）。spawn したタスクの中でも、そのタスクだけで済むと考えない。Book of Verse には「spawn したタスクだけが終わる」と読める記述があり、digest と食い違う（要確認）。実機での影響範囲の確認はまだ 未検証。どちらでも壊れないよう、本番では使わない方向で設計し、使うならメッセージで原因を追えるようにする（→ [OutcomeTypes](OutcomeTypes.md) の 5）。

## アンチパターン
- 終わらない処理を rush の枝に入れる。
- 必ず完了させたい処理を branch で起動する。
- 重い for ループを race の枝に入れて、タイムアウトで止まると思う。
- 枝の中の `return` で「その枝だけ終わる」と思う。
- loop の中の race の枝で `break` して loop を抜けようとする（3581）。

## 関連
- [RaceSyncBranch](RaceSyncBranch.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
- [DeferCleanup](DeferCleanup.md)
- [FrameTimingAndSleep](FrameTimingAndSleep.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [OutcomeTypes](OutcomeTypes.md)
- [CompileErrorCodes](CompileErrorCodes.md)
