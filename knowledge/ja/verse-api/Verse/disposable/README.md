# disposable

> 要約: 使い終わったら`Dispose()`で片付ける物のインターフェースです。身近な例は`creative_prop`で、`Dispose()`を呼ぶとレベルから消えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
この型のまま受け取るのは、種類の違う物をまとめて片付けるときです。まだ残っているかも知りたいなら、`IsValid[]`が足された[invalidatable](../invalidatable/README.md)で受けます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# ラウンドの間に出した物を覚えておき、終わりにまとめて消す
round_cleanup := class:
    var Spawned:[]disposable = array{}

    Track(Item:disposable):void =
        set Spawned += array{Item}

    Clear():void =
        for (Item : Spawned):
            Item.Dispose()
        set Spawned = array{}
```

## 動きと注意点
`creative_prop`は、2回`Dispose()`してもエラーになりませんでした（v44.00）。先に壊された物が混ざっていても、そのまま呼んで大丈夫です。

自分のクラスに実装する場合は、2回目を無視する処理も自分で書きます。`Dispose()`は呼ばれた回数だけ実行されます。

## 宣言
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
    # Cleans up this object.
    Dispose<public>():void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Dispose` | 片付ける。`creative_prop`ならレベルから消える |

## 関連
- [creative_prop](../../Fortnite/creative_prop/README.md)
