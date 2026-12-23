# BPVM と VerseVM（Verse の 2 つの実行系の違い）

> 要約: 同じコードなのに速さや結果が違う、という人向けに、BPVMとVerseVMの違いと、どちらでも同じ結果になる書き方を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（項目ごとの内訳は「確認したこと」）

## Verseには実行系が2つあります
UEFNのVerseは、同じコードをBPVMとVerseVMのどちらでも動かせます。BPVMは旧来の実行系、VerseVMは新しい実行系です。エディターのセッションは設定で切り替えられて、ライブのセッションはEpic側で切り替わってきました。

ほとんどのコードは同じように動きますが、速さと境界のケースは違います。どちらのVMの結果かを書かずに記録すると、後で食い違ったときに原因が分からなくなってしまいます。

## 違いと書き方

### 1. それぞれ何で、どちらで動くのか
| | BPVM | VerseVM |
|---|---|---|
| 位置づけ | 旧来の実行系 | 新しい実行系。言語機能を足しやすく、ベンチマークで約5倍速いというEpicの説明 |
| エディターのセッション | 「Verse VMを使用」がオフ | 「Verse VMを使用」がオン（42.40から切り替え可能） |
| ライブのセッション | — | 2026-11-20のテストで新VMに切り替え。11-23に一部の島の永続データの不具合で一時的にBPVMへ戻り、11-25のサーバー更新で新VMに復帰（再公開は不要）。今すべての島がそうかは未確認 |

切り替えるときは、ツールバーの「セッションを開始」の右の3点アイコン →「セッション オプション」→「Verse VMを使用」です。次に始めるセッションから効いて、設定はエディターに残ります。

どちらで動いたかは、空のループ1周の`profile`（VerseVM 196 ns、BPVM 440 nsほど）でも見分けられます。エディターのログの表示とも一致しました。

### 2. 違い
| 項目 | BPVM | VerseVM | 確かさ |
|---|---|---|---|
| 速さ | 空ループ440 ns、classの生成9,707 ns、`spawn` 11,191 ns、文字列の比較7,080 ns | 196 ns、881 ns、1,417 ns、507 ns | 片側だけ確認（v44.00の実機の`profile`。→ [VersePerformancePatterns](VersePerformancePatterns.md)） |
| intの範囲 | 64ビット。あふれると実行時エラー | 任意精度 | 公式ドキュメント。UEFNのVerseVMであふれさせる確認はしていない（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)） |
| raceでキャンセルされた枝の、関数スコープの`defer` | 未検証 | 実行される。順は勝った枝 → 負けた枝（後に書いたものから） | VerseVMは確認済み（v44.00） |
| raceの負けた枝の開始 | 開始されない | 開始されない | 公式ドキュメント（→ [ConcurrencyRules](ConcurrencyRules.md)） |
| Verseデバッガー（alpha） | 使えない | 使える | 公式ドキュメント（v44.00のリリースノート） |
| 永続データ | — | `void`値の永続化がBPVMと互換。mapに新しいキーを足しても保存されないことがあった不具合も修正 | 公式ドキュメント（v44.00のリリースノート） |

速さの差は大きくて、空ループで約2倍、classの生成で約11倍です。Verseデバッガーを使いたい場合は、VerseVMにしてあげます。

### 3. どちらでも同じ結果にする書き方
intは64ビットの範囲に収めましょう。上限を`Min`で抑えておくと安心です。

raceでキャンセルされる枝の後片付けを、関数スコープの`defer`だけに任せないでください。BPVMで実行されるかはまだ確認していないので、後片付けはraceの外に置きます（[DeferCleanup](DeferCleanup.md)、[RaceSyncBranch](RaceSyncBranch.md)）。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 占領の処理。中止する側が CancelRequested を Signal する
capture_component<public> := class<final_super>(component):
    CancelRequested<public>:event() = event(){}
    var IsCapturing<private>:logic = false

    OnSimulate<override>()<suspends>:void =
        set IsCapturing = true
        race:
            CancelRequested.Await()
            Capture()
        # 後片付けは race の外に置く。勝った枝がどちらでも、ここを通る
        set IsCapturing = false

    Capture()<suspends>:void =
        Sleep(5.0)
        Print("captured")
```
（型チェック済み・v44.10）

中止と占領のどちらの枝が勝っても、raceの後ろの`set IsCapturing = false`を必ず通ります。

処理の重さは、遅い方のBPVMの数字で見積もります。classの生成・`spawn`・文字列の比較は、毎フレーム何度もしないようにしましょう。

実機の検証結果には、「v44.00、VerseVM」のように必ずVMを書いてください。「Verse VMを使用」がオンのまま、BPVMの結果として記録してしまうことがあります。速さの比較も、片方のVMだけで結論にしないでください。

## 確認したこと
- 確認済み（v44.00）: 1のVMの見分け方と、VerseVMでキャンセルされた枝の`defer`。
- 片側だけ確認（v44.00）: 速さの数字（実機の`profile`）。
- 公式ドキュメント・公式フォーラムの告知: VMの位置づけ、切り替え、ライブのセッションの経緯、intの範囲、デバッガー、永続データ。
- 未検証: BPVMでの関数スコープの`defer`、UEFNのVerseVMでintをあふれさせた場合、今すべての島が新VMかどうか。

## 関連
- [VersePerformancePatterns](VersePerformancePatterns.md)
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
- [DeferCleanup](DeferCleanup.md)
- [SaveDataPatterns](SaveDataPatterns.md)
