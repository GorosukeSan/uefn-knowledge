# エフェクト指定子

> 要約: 関数を呼んだだけなのにV3512が出る、というときのために、エフェクト指定子の種類と呼び出しの決まりをまとめます。
> 対象: UEFN v44.10

## 書き方
```verse
Name()<reads><decides>:int
c := class<computes>:
```

エフェクト指定子は、関数の本体でしてよいことの範囲を決めるものです。自分の指定子で許されていない呼び出しや書き込みをすると、V3512になります。

何も書かない関数は、`<transacts>`にno_rollbackが加わった扱いです。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

stock := class:
    var Count:int = 0

    # 読むだけ
    Get()<reads>:int =
        Count

    # 書き換える
    Add(Delta:int)<transacts>:void =
        set Count += Delta

    # 失敗したら書き込みは戻る
    TryUse()<transacts><decides>:void =
        set Count -= 1
        Count >= 0

effects_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        Items := stock{}
        Items.Add(1)
        if (Items.TryUse[]):
            Print("used")
        if (not Items.TryUse[]):
            Print("empty, count={Items.Get()}")
```

在庫の数を持つclassです。読むだけのGetは`<reads>`、書き換えるAddは`<transacts>`にしています。

TryUseは`<decides>`も付いているので、在庫が足りなくて失敗すると、引いた分の書き込みは元に戻ります。在庫がマイナスのまま残ることはありません。

## 指定子の一覧
| 指定子 | varを読む | `set` | 新しく作る（`var`など） | 失敗 | 待つ |
|---|---|---|---|---|---|
| [computes](computes.md) | 不可 | 不可 | 不可 | 不可 | 不可 |
| [reads](reads.md) | 可 | 不可 | 不可 | 不可 | 不可 |
| [writes](writes.md) | 不可 | 単独では不可 | 不可 | 不可 | 不可 |
| [allocates](allocates.md) | 不可 | 不可 | 可 | 不可 | 不可 |
| [transacts](transacts.md) | 可 | 可 | 可 | 不可 | 不可 |
| [converges](converges.md) | 不可 | 不可 | 不可 | 不可 | 不可 |
| 指定なし | 可 | 可 | 可 | 不可 | 不可 |

失敗する可能性があることを表す[decides](decides.md)と、途中で待てることを表す[suspends](suspends.md)は、上の指定に足して使います。[predicts](predicts.md)はプレイヤーの端末で先に実行する予測実行で、書き込めるのは`<predicts>`のvarだけです。

## どれを書けばいいのか
| やりたいこと | 書くもの |
|---|---|
| 計算だけ | `<computes>` |
| 状態を読む | `<reads>` |
| 状態を書き換える | `<transacts>` |
| 失敗する判定 | `<computes><decides>` / `<reads><decides>` / `<transacts><decides>` |
| 待つ | `<suspends>` |

## 呼び出しの決まり

指定なしの関数からは、`<transacts>`の関数も呼べます。逆に、`<transacts>`の関数や失敗コンテキストから指定なしの関数を呼ぶと、V3512です。`if`の条件で呼んでエラーになるのは、たいていこれです。

`<decides>`や`<suspends>`だけを書いた関数には、no_rollbackが残ります。`<decides>`は`<computes>`、`<reads>`、`<transacts>`のどれかと一緒に書いてあげましょう。

`spawn{}`は`<transacts>`の関数の中ではV3512になります。

`<computes>`の関数は`<transacts>`の関数型の引数に渡せますが、逆はV3509です。overrideではエフェクトを減らせますが、増やすことはできません（[override](override.md)）。

指定子を書く順番は自由です。エフェクトの過不足は、型チェックの段階で調べられます。

## 組み合わせられないもの
| 組み合わせ | 結果 |
|---|---|
| `<computes>` `<converges>` `<transacts>`のうち2つ | V3565 |
| `<reads>` `<writes>` `<allocates>`と`<transacts>` | V3565 |
| `<reads>` `<writes>` `<allocates>`どうし | 書けます |
| 同じ指定子を2回 | V3565 |
| `<decides>`と`<suspends>` | V3656 |
| `<varies>` | V3565（廃止。`<reads><allocates>`にします） |
| `<no_rollback>` | 書けません（V3506）。指定子を書かないと付きます |

## 関連
[computes](computes.md) ／ [reads](reads.md) ／ [writes](writes.md) ／ [allocates](allocates.md) ／ [transacts](transacts.md) ／ [converges](converges.md) ／ [decides](decides.md) ／ [suspends](suspends.md) ／ [predicts](predicts.md) ／ [failure](failure.md) ／ [エフェクト指定子とno_rollback](../uefn/01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
