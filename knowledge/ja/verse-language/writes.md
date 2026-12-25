# writes

> 要約: 「書き込むから`<writes>`」と付けると`set`がエラーになる理由と、代わりに使う指定子を紹介します。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

box := class:
    var Value:int = 0

    # set には reads・writes・allocates が全部要る
    Put()<reads><writes><allocates>:void =
        set Value = 1
```

`<writes>`は、状態の書き込みを表すエフェクト指定子です。ただ、`set`にはreads・writes・allocatesの3つが必要なので、`<writes>`だけでは`set`できません。

Putのように3つ並べれば書けますが、普通の書き込みなら`<transacts>`を使うのがオススメです。`<writes>`だけを付けると、`set`の行でV3512になります。

## 書き方
```verse
Name()<writes>:void
Name2()<reads><writes><allocates>:void
```

付けられるのは、関数・メソッド、class・struct・interface、関数の型です。

## 指定ごとの結果

classのvarを`set`する関数を、指定を変えて書いた結果です。ローカルの`var`でも変わりません。

| 指定 | 結果 |
|---|---|
| `<writes>` | V3512（readsとallocatesが無い） |
| `<reads><writes>` | V3512（allocatesが無い） |
| `<writes><allocates>` | V3512（readsが無い） |
| `<reads><writes><allocates>` / `<transacts>` | 通る |
| `<allocates>` / `<reads>` | V3512 |

## 呼び出しと併用の決まり

`<writes>`の関数は、varを読むことができません。`<transacts>`の関数からは呼べますが、`<computes>`の関数から呼ぶとV3512です。`<reads><writes><allocates>`と3つ並べた関数は`<transacts>`と同じ範囲なので、`<transacts>`の関数と互いに呼び合えます。

`<writes><writes>`と、`<transacts>`との併用はV3565になります。`<computes><writes>`は書けます。

v44.10のdigestには、`<writes>`を付けた宣言がありません。自分のコードで単独で書く場面は、ほぼ無いです。

## 関連
- [effects](effects.md) / [transacts](transacts.md) / [reads](reads.md) / [allocates](allocates.md)
