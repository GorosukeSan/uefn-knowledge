# editable_curve

> 要約: 時間に合わせて変わる数を、エディタのグラフで決められる型です。敵の出る間隔や、跳ねる動きの高さなどを、数式を書かずに調整できます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/Curves`

## 使い方
`@editable`にして、`Evaluate`に時間を渡すと、その時点の値が返ります。次の例は、ゲームが進むほど敵の出る間隔を変えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /UnrealEngine.com/Temporary/Curves }
using { /Verse.org/Simulation }

wave_device := class(creative_device):
    # 横がゲームの進み具合（0〜1）、縦が次の敵までの秒数
    @editable
    IntervalCurve:editable_curve = editable_curve{}

    @editable
    GameSeconds:float = 180.0

    @editable
    Spawner:npc_spawner_device = npc_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Start := GetSimulationElapsedTime()
        loop:
            Elapsed := GetSimulationElapsedTime() - Start
            if (Elapsed >= GameSeconds):
                break
            Interval := IntervalCurve.Evaluate(Elapsed / GameSeconds)
            # カーブを描き忘れても空回りしない
            Sleep(Max(Interval, 0.5))
            Spawner.Spawn()
```

横軸を秒ではなく0〜1の割合にしておくと、ゲームの長さを変えてもグラフを描き直さずに済みます。

待ってから出しているのは、ゲームが始まった直後は`Spawn`を呼んでも敵が出ないことがあるためです。同時に出せる数の上限に達している間も出ないので、[npc_spawner_device](../../Fortnite/npc_spawner_device/README.md)の設定で先に増やしておきます。

## 動きと注意点
グラフを何も描いていない状態では、どの時間でも`0.0`が返ります（v44.00）。割り算や`Sleep`に使うときは、上の例のように下限を決めておきます。

## 宣言
```verse
editable_curve<native><public> := class<final><concrete>:
    # Evaluates this float curve at the specified time and returns the result as a float
    Evaluate<native><public>(Time:float):float
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | 渡した時間での値を返す |

## 関連
- [扉や足場をなめらかに動かす](../../../uefn/06_Samples/TweenMove.md)
