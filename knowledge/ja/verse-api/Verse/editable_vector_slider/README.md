# editable_vector_slider

> 要約: `vector3`などの成分を、それぞれスライダーで動かせるようにする属性です。大きさの倍率や位置の微調整に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
書き方は[editable_vector_number](../editable_vector_number/README.md)と同じで、かっこの中は成分の型の`float`です。スライダーの両端になる`MinComponentValue`と`MaxComponentValue`を書いておきます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# シーンに1回だけ入れる物の例。外して入れ直すと、倍率がもう一度掛かる
stretch_component<public> := class<final_super>(component):

    # 置いたときの大きさに掛ける倍率
    @editable_vector_slider(float):
        ShowPreserveRatio := true
        MinComponentValue := option{0.5}
        MaxComponentValue := option{3.0}
        SliderDelta := option{0.1}
    Stretch:vector3 = vector3{Forward := 1.0, Left := 1.0, Up := 1.0}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Placed := Entity.GetLocalTransform()
        NewTransform := transform:
            Translation := Placed.Translation
            Rotation := Placed.Rotation
            Scale := Placed.Scale * Stretch
        Entity.SetLocalTransform(NewTransform)
```

1回に動く量は`SliderDelta`で決めます。`SliderExponent`とマウスの感度の項目は、[editable_slider](../editable_slider/README.md)と同じ意味です。

位置をcm単位で正確に入れたい項目は、`editable_vector_number`の方が扱いやすいです。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_slider:)Simulation_editable_vector_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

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
