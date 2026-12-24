# creative_object

> 要約: クリエイティブデバイスとプロップの基底クラス。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Base class for creative devices and props.
creative_object<native><public> := class<epic_internal>(creative_object_interface):
    # Returns the transform of the `creative_object` with units in cm. You must check `creative_object.IsValid` before calling this if there is a possibility the object has been disposed or destroyed by gameplay.
    # Otherwise a runtime error will result.
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Teleports the `creative_object` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `creative_object` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `creative_object` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_object` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `creative_object` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_object` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Gets the global transform of this object.
    GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Sets the global transform of this object.
    SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    @available {MinUploadedAtFNVersion := 4300}
    # Adds a `tag` instance to this object. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<override><native><final>(Tag:tag)<transacts>:tag_key

    @available {MinUploadedAtFNVersion := 4300}
    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one tag of type `tag_type` is found on this object, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if at least one type in `tag_types` cannot be found on this object, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one of the types in `tag_types` is found on this object, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetTransform](GetTransform.md) | `creative_object` のトランスフォームを cm 単位で返す。破棄された可能性がある場合は先に `creative_object.IsValid` を確認する必要があり、でないと実行時エラーになる。 |
| [TeleportTo](TeleportTo.md) | `creative_object` を指定した位置・回転へテレポートする。トランスフォームを取るオーバーロードもある。失敗することがある（`<decides>`）。 |
| [MoveTo](MoveTo.md) | `creative_object` を指定した位置・回転へ、指定秒数かけて移動する。再生中のアニメーションは停止され `AnimationNotSet` 状態になる。待機する（`<suspends>`）。 |
| [GetGlobalTransform](GetGlobalTransform.md) | このオブジェクトのグローバルトランスフォームを返す。 |
| [SetGlobalTransform](SetGlobalTransform.md) | このオブジェクトのグローバルトランスフォームを設定する。 |
| [AddTag](AddTag.md) | この `creative_object` に `tag` のインスタンスを追加し、そのインスタンス固有の `tag_key` を返す。 |
| [RemoveTag](RemoveTag.md) | `tag_key` に対応するタグインスタンスを削除する。削除できれば成功し、できなければ失敗する（`<decides>`）。 |
| [RemoveAllTags](RemoveAllTags.md) | `tag_type` のタグインスタンスをすべて削除する。1つでも削除できれば成功し、なければ失敗する（`<decides>`）。 |
| [RemoveAllTagsExcept](RemoveAllTagsExcept.md) | `tag_type` 以外のタグインスタンスをすべて削除する。1つでも削除できれば成功し、なければ失敗する（`<decides>`）。 |
| [ContainsTag](ContainsTag.md) | `tag_type` のタグがこのオブジェクトに1つでもあれば成功し、なければ失敗する（`<decides>`）。 |
| [ContainsAllTags](ContainsAllTags.md) | `tag_types` の型がすべてこのオブジェクトにあれば成功し、1つでも欠ければ失敗する（`<decides>`）。`tag_types` が空なら成功する。 |
| [ContainsAnyTag](ContainsAnyTag.md) | `tag_types` のいずれかの型がこのオブジェクトにあれば成功し、なければ失敗する（`<decides>`）。`tag_types` が空なら失敗する。 |
| [GetSimulationEntity](GetSimulationEntity.md)（拡張） | この `creative_object` が動作している体験のルートにある simulation entity を返す。有効な SimulationEntity のない文脈では失敗する（`<decides>`）。 |

## 注意点
- `epic_internal` のため、ユーザーコードから継承・生成はできない。
