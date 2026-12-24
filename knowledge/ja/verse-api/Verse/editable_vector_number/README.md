# editable_vector_number

> 要約: `vector3`などの項目に、成分ごとの範囲と刻みを付ける属性です。部屋の大きさや位置のずれを、数字で入れたいときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
かっこの中に書くのは`vector3`ではなく、成分の型の`float`です。範囲と刻みは、3つの成分に同じ値が当たります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

room_shape_component<public> := class<final_super>(component):

    # 部屋の大きさ（cm）
    @editable_vector_number(float):
        ShowPreserveRatio := true
        MinComponentValue := option{100.0}
        MaxComponentValue := option{5000.0}
        SpinBoxDelta := option{50.0}
    RoomSize:vector3 = vector3{Forward := 800.0, Left := 600.0, Up := 300.0}

    # 風の向き
    @editable_vector_number(float):
        ShowNormalize := true
    WindDirection:vector3 = vector3{Forward := 1.0}
```

`ShowPreserveRatio`は、比率を固定するボタンを出します。固定している間は、1つの成分を変えるとほかも同じ割合で変わるので、大きさの項目に向いています。

`ShowNormalize`は、向きを保って長さを1にするボタンを出します。方向を入れる項目で使います。

成分ごとに違う範囲にしたい場合は、`Forward`と`Up`を別々の`float`に分けて、[editable_number](../editable_number/README.md)を付けてください。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_number:)Simulation_editable_vector_number_Variance<private>():tuple(t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## 関連
- [editable（属性の選び方）](../editable/README.md)
- [editable_vector_slider](../editable_vector_slider/README.md)
- [vector3](../vector3/README.md)
