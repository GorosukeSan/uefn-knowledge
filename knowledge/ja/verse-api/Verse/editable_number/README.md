# editable_number

> 要約: 数値の項目に、入力できる範囲と刻みを付ける属性です。0で割る、負の秒数で待つ、といった設定ミスを入力の時点で防げます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
個数・秒数・距離のように、正確な数を打ち込みたい項目に使います。マウスで動かしながら感触を決めたい値には[editable_slider](../editable_slider/README.md)が合います。

## 使い方
`@editable_number(int)`か`@editable_number(float)`と、型を書きます。型を省くとエラー3547です。値は`option{}`で包み、上限だけ・下限だけの指定もできます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

wave_settings_component<public> := class<final_super>(component):

    # 1回に出す数
    @editable_number(int):
        MinValue := option{1}
        MaxValue := option{20}
    SpawnCount:int = 5

    # 出す間隔（秒）
    @editable_number(float):
        MinValue := option{0.25}
        MaxValue := option{60.0}
        SpinBoxDelta := option{0.25}
    IntervalSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Print("出現: {SpawnCount}体")
            Sleep(IntervalSeconds)
```

`SpinBoxDelta`は、値をそろえる刻みです。上の例なら、間隔は0.25秒ごとの値になります。

## 動きと注意点
- 範囲が効くのは、エディターで入力するときです。コードの中で計算した値や、`var`へ入れた値までは制限しません。そちらは`Clamp`で収めます。
- `MinValue`の型は、かっこに書いた型と同じにします。`float`の項目に`option{0}`とは書けません。
- 0にも意味がある場合は、`ToolTip`で「0なら止まらない」のように伝えておくと、迷わず設定できます。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_number:)Simulation_editable_number_Variance<private>():tuple(t, t, t) = external {}

    # The minimum value the editor allows.
    MinValue<public>:?t = external {}

    # The maximum value the editor allows.
    MaxValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## 関連
- [editable（属性の選び方）](../editable/README.md)
- [learn: 数値の範囲を決める](https://learn.gorosuke.net/verse-docs/attribute/editable-number/)
