# Random

> 要約: 乱数のモジュールです。整数か小数をランダムに選ぶ関数と、配列を混ぜる関数の3つがあります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Random`

## 選び方
| やりたいこと | 使う物 |
| --- | --- |
| 何番かを選ぶ、サイコロを振る | `GetRandomInt(1, 6)` |
| 確率で当たりを決める、位置を散らす | `GetRandomFloat(0.0, 1.0)` |
| 全部を1回ずつ、順番だけ変えて使う | `Shuffle(Items)` |

## 使い方
ボタンを押すと景品を1つ選び、たまに大当たりを出すデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

prize_button_device := class(creative_device):

    @editable
    DrawButton:button_device = button_device{}

    @editable
    Prizes:[]item_granter_device = array{}

    @editable
    Jackpot:item_granter_device = item_granter_device{}

    # 大当たりの確率（0〜1）
    @editable
    JackpotRate:float = 0.05

    OnBegin<override>()<suspends>:void =
        DrawButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (GetRandomFloat(0.0, 1.0) < JackpotRate):
            Jackpot.GrantItem(Agent)
        else if (Prize := Prizes[GetRandomInt(0, Prizes.Length - 1)]):
            Prize.GrantItem(Agent)
```

両端の値も出ます。配列から選ぶときの上限は`Length`ではなく`Length - 1`です。空の配列だと`-1`になりますが、`Prizes[…]`が失敗するので、上のように`if`で受けておけば止まりません。

確率は、0〜1の乱数が当たる割合より小さいかで決めます。`JackpotRate`が0.05なら、およそ20回に1回です。

## 動きと注意点
- 前の結果とは関係なく選ぶので、同じ物が続くことがあります。続けたくないときは、`Shuffle`した配列を前から使い、終わったらまた混ぜます（[同じ物を続けない選び方](../../../uefn/06_Samples/NoRepeatRandom.md)）。
- 出やすさに差を付けたい場合は、重みの合計までの乱数を引きます（[重み付きの抽選](../../../uefn/06_Samples/WeightedLoot.md)）。
- `Shuffle`は新しい配列を返します。元の配列は変わらないので、戻り値を受け取ってください。
- 2つの引数は、大小が逆でも動きます。
- 乱数のシードを決める関数は、v44.10のdigestにはありません。同じ並びをもう一度出したいなら、選んだ結果を配列に残します。
- `<transacts>`なので、`<computes>`や`<reads>`だけの自作関数からは呼べません。

## 宣言
```verse
# Returns a uniformly distributed, cryptographically-secure random `int` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomInt<native><public>(Low:int, High:int)<transacts>:int

# Returns a uniformly distributed, cryptographically-secure random `float` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomFloat<native><public>(Low:float, High:float)<transacts>:float

# Makes an `array` with the same elements as `Input` shuffled in a random order.
Shuffle<public>(Input:[]t where t:type)<transacts>:[]t = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetRandomInt` | 2つの値の間の整数を返す。両端を含む。 |
| `GetRandomFloat` | 2つの値の間の小数を返す。両端を含む。 |
| `Shuffle` | 並びを混ぜた新しい配列を返す。 |

## 関連
- [learn: 乱数](https://learn.gorosuke.net/verse-math/number/random/)
