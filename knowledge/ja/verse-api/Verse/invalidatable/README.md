# invalidatable

> 要約: 途中で消えることがある物のインターフェースです。`IsValid[]`で、まだ使えるかを確かめられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
実装しているのは`creative_prop`です。小道具を変数に入れておいて、時間がたってから触る処理で使います。その間に、別の処理が`Dispose()`しているかもしれないためです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

prop_pool := class:
    var Props:[]creative_prop = array{}

    # まだ残っている物だけにして返す
    Refresh():[]creative_prop =
        Alive := for (Prop : Props, Prop.IsValid[]):
            Prop
        set Props = Alive
        Alive
```

消えた物が配列に残り続けないように、使う前に`IsValid[]`で絞り込んでいます。

## 動きと注意点
`Dispose()`を呼ぶと、その直後から`IsValid[]`は失敗します。もう一度`Dispose()`しても変わりません（v44.00）。

## 宣言
```verse
# Implemented by classes whose instances can become invalid at runtime.
invalidatable<native><public> := interface(disposable):
    # Succeeds if this object is still valid.
    IsValid<public>()<transacts><decides>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsValid` | まだ使えるなら成功する |
| `Dispose` | [disposable](../disposable/README.md)から受け継いだ関数。片付ける |

## 関連
- [creative_prop](../../Fortnite/creative_prop/README.md)
