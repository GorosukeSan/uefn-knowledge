# editable_slider

> 要約: 数値の項目を、スライダーで動かせるようにする属性です。音量・割合・明るさのように、動かしながら決めたい値に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
端から端までの幅が決まっていて、細かい数字そのものには意味が薄い値に向いています。「ちょうど12」のように正確な数が大事なら、[editable_number](../editable_number/README.md)を選びます。

## 使い方
スライダーの両端になるので、`MinValue`と`MaxValue`は両方書いておきます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

drop_rate_component<public> := class<final_super>(component):

    # 出る確率（0で出ない、1で必ず出る）
    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{1.0}
        SliderDelta := option{0.05}
    DropRate:float = 0.25

    # 散らばる角度（度）
    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{180.0}
        SliderDelta := option{5.0}
    SpreadDegrees:float = 45.0
```

`SliderDelta`は1回に動く量です。0〜1の割合なら0.05、角度なら5.0くらいにすると、きりのよい値で止めやすくなります。

`SliderExponent`は、目盛りの付き方を曲げる値です。digestでは1〜20がよく使う範囲とされています。10〜10000のように幅が広い値で、片側を細かく動かしたいときに試してください。

## 動きと注意点
- 型の書き方、`option{}`で包む点、範囲がエディターの入力だけに効く点は、`editable_number`と同じです。
- `MouseLinearDeltaSensitivity`は、マウスで動かしたときの値の変わりやすさです。初期値のままで困ったときだけ変えます。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_slider:)Simulation_editable_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # The minimum value of the editor slider.
    MinValue<public>:?t = external {}

    # The maximum value of the editor slider.
    MaxValue<public>:?t = external {}

    # The amount the slider moves for each step.
    SliderDelta<public>:?t = external {}

    # Used to scale a slider exponentially. Common values are found within the range of 1-20.
    SliderExponent<public>:?t = external {}

    # Used to change how sensitive the field value is when moving the slider via mouse cursor.
    MouseLinearDeltaSensitivity<public>:float = external {}

    MouseShiftMovePixelPerDelta<public>:float = external {}
```

## 関連
- [editable（属性の選び方）](../editable/README.md)
- [editable_vector_slider](../editable_vector_slider/README.md)
