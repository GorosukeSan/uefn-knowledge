# float_range

> 要約: 最小値と最大値を1組で持つ構造体です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
「出現間隔は2〜5秒」のような幅を、2つの変数に分けずに持てます。ただ、入っているかを調べる関数や、範囲に収める関数は付いていません（v44.10）。[Clamp](../Verse/Clamp.md)などに2つの値を渡して使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Random }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

wave_spawner_component<public> := class<final_super>(component):
    Interval:float_range = float_range{Minimum := 2.0, Maximum := 5.0}

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(GetRandomFloat(Interval.Minimum, Interval.Maximum))
            Print("spawn")
```

`@experimental`なので、公開する島では使えません。公開する島では、同じ形の構造体を自分で作るのが早道です。

## 動きと注意点
最小と最大を逆に入れても、エラーにはならず、そのまま入ります（v44.00）。`Clamp`は順番が逆でも正しく働きますが、自分で比べる処理では、だれも入らない範囲になってしまいます。何も書かずに作ると、どちらも`0.0`です。

## 宣言
```verse
@experimental
# A range with a minimum and maximum value. For a value to fall inside of this range, the min value must be less than or equal to the max value.
float_range<native><public> := struct<concrete>:
    Minimum<native><public>:float = external {}

    @editable
    Maximum<native><public>:float = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Minimum` | `float` | 範囲の小さい方 |
| `Maximum` | `float` | 範囲の大きい方 |
