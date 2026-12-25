# エフェクト指定子

> 要約: 関数を呼んだだけなのにV3512が出る、というときのために、エフェクト指定子の種類と呼び出しの決まりをまとめます。
> 対象: UEFN v44.10

## 書き方
```verse
Name()<reads><decides>:int
c := class<computes>:
```

エフェクト指定子は、関数の本体でしてよいことの範囲を決めるものです。自分の指定子で許されていない呼び出しや書き込みをすると、V3512になります。

何も書かない関数は、`<transacts>`にno_rollbackが加わった扱いです。no_rollbackは「失敗しても元に戻せない」という印で、付いている関数は`if`の条件のような[失敗コンテキスト](failure.md)から呼べません。class・struct・interfaceは、何も書かないと`<transacts>`扱いです。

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

失敗する可能性があることを表す[decides](decides.md)と、途中で待てることを表す[suspends](suspends.md)は、上の指定に足して使います。[predicts](predicts.md)は、プレイヤーの端末で先に実行する予測実行の指定子です。

## どれを書けばいいのか
| やりたいこと | 書くもの |
|---|---|
| 計算だけ | `<computes>` |
| 状態を読む | `<reads>` |
| 状態を書き換える | `<transacts>` |
| 失敗する判定 | `<computes><decides>` / `<reads><decides>` / `<transacts><decides>` |
| 待つ | `<suspends>` |

## 呼び出しの決まり

呼べるのは、自分の指定子の範囲に収まっている関数だけです。

| 呼ぶ側 ＼ 呼ばれる側 | 指定なし | transacts | reads | writes | allocates | computes |
|---|---|---|---|---|---|---|
| 指定なし | 可 | 可 | 可 | 可 | 可 | 可 |
| `<transacts>` | V3512 | 可 | 可 | 可 | 可 | 可 |
| `<reads>` | V3512 | V3512 | 可 | V3512 | V3512 | 可 |
| `<writes>` | V3512 | V3512 | V3512 | 可 | V3512 | 可 |
| `<allocates>` | V3512 | V3512 | V3512 | V3512 | 可 | 可 |
| `<computes>` | V3512 | V3512 | V3512 | V3512 | V3512 | 可 |

`<reads><allocates>`のように並べると、両方の範囲を合わせた物になります。`<reads><writes><allocates>`は`<transacts>`と同じ範囲です。

指定なしの関数からは、`<transacts>`の関数も呼べます。逆に、`<transacts>`の関数や失敗コンテキストから指定なしの関数を呼ぶと、V3512です。`if`の条件で呼んでエラーになるのは、たいていこれです。

失敗コンテキストに入っても、できることは増えません。`<computes>`の関数の中では、`if`の条件に書いても`<transacts><decides>`の関数はV3512です。

`<decides>`や`<suspends>`だけを書いた関数には、no_rollbackが残ります。`<decides>`は`<computes>`、`<reads>`、`<transacts>`のどれかと一緒に書いてあげましょう。

`spawn{}`は`<transacts>`の関数の中ではV3512になります。

指定子を書く順番は自由です。エフェクトの過不足は、型チェックの段階で調べられます。

## 関数の型

`<computes>`の関数は`<transacts>`の関数型の引数に渡せますが、逆はV3509です。`<decides>`や`<suspends>`の型の引数にも、付いていない関数を渡せます。

関数の型も、何も書かないと指定なしの扱いです。そのため、受け取った関数を`<transacts>`の関数の中で呼ぶとV3512になります。引数の型にも指定子を書いてあげましょう。

```verse
# NG: V3512。Gが指定なしの型になっている
Use(G():int)<transacts>:int =
    G()
```

```verse
Use(G()<transacts>:int)<transacts>:int =
    G()
```

## overrideで変えられる向き

overrideではエフェクトを減らせますが、増やすことはできません（[override](override.md)）。増やすと別の関数の扱いになり、V3532とV3523が出ます。

| 親 → 子 | 結果 |
|---|---|
| 指定なし → `<transacts>` / `<computes>` | 通ります |
| `<transacts>` → `<reads>` / `<computes>` | 通ります |
| `<transacts><decides>` → `<transacts>` | 通ります |
| `<suspends>` → 指定なし / `<transacts>` | 通ります |
| `<transacts>` → 指定なし | V3532 / V3523 |
| `<computes>` → `<reads>`、`<reads>` → `<allocates>` | V3532 / V3523 |
| `<computes><decides>` → `<decides>` | V3532 / V3523 |
| `<decides>` / `<suspends>`を足す | V3532 / V3523 |

間違えやすいのは、子で指定子を書き忘れたときです。指定なしはいちばん範囲が広いので、「何も足していない」つもりでもエフェクトが増えています。

## classに付けたとき

classやstructの指定子が決めるのは、作るとき（フィールドの初期値と`block:`）のエフェクトです。メソッドには関係しないので、`class<computes>`に`<transacts>`のメソッドも書けます。

継承の向きは、overrideと逆になります。子は親以上のエフェクトを持つ必要があり、`class<computes>`の子を`<transacts>`にするのは通りますが、指定なしのclassやinterfaceの子を`class<computes>`にするとV3512です。子を作ると親の部分も一緒に作られるためです。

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
