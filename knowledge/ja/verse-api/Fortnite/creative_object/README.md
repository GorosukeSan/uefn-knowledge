# creative_object

> 要約: デバイスとpropに共通する親のクラスです。位置を調べる、動かす、タグを付けるといった操作は、どちらに対しても同じように書けます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れない型です（`<epic_internal>`）。デバイスだけ、propだけを扱うなら、それぞれの型を書けば足ります。この型を使うのは、両方をまとめて扱う関数の引数にするときです。

| 型 | 何を表すか |
| --- | --- |
| [creative_object_interface](../creative_object_interface/README.md) | 位置とタグを調べられる物。タグの検索が返す型 |
| `creative_object` | さらに動かせる物。デバイスとpropの共通の親 |
| [creative_prop](../creative_prop/README.md) | レベルに置いた物。隠す、色を変える、消すもできる |
| [creative_device](../creative_device/README.md) | 自分でVerseを書くデバイス |

## 使い方
次の例は、ボタンを押すと、扉のpropと、そこに付けたボタンのデバイスを一緒に3メートル持ち上げます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

lift_door_device := class(creative_device):

    @editable
    DoorProp:creative_prop = creative_prop{}

    @editable
    DoorButton:button_device = button_device{}

    @editable
    RiseSeconds:float = 2.0

    OnBegin<override>()<suspends>:void =
        DoorButton.InteractedWithEvent.Await()
        DoorButton.Disable()
        sync:
            Raise(DoorProp)
            Raise(DoorButton)

    # prop でもデバイスでも受け取れる
    Raise(Target:creative_object)<suspends>:void =
        Start := Target.GetGlobalTransform()
        Destination := transform:
            Translation := Start.Translation + vector3{Forward := 0.0, Left := 0.0, Up := 300.0}
            Rotation := Start.Rotation
            Scale := Start.Scale
        Target.MoveTo(Destination, RiseSeconds)
```

`Raise`の引数が`creative_object`なので、propもデバイスも同じ関数に渡せます。`sync`で並べているのは、両方を同時に動かし、どちらも着いてから次へ進むためです。

### 動かし方を選ぶ
| 関数 | 動き | 失敗したとき |
| --- | --- | --- |
| `MoveTo` | 秒数をかけて動く。着くまで待つ | [move_to_result](../move_to_result/README.md)で返る |
| `TeleportTo[]` | すぐに移る | `[]`の呼び出しが失敗する |
| `SetGlobalTransform` | すぐに移る | 結果は返らない |

`MoveTo`の結果の使い方は[creative_device.MoveTo](../creative_device/MoveTo.md)で説明しています。物理が有効なpropでは、`TeleportTo[]`が成功しても動かないことがあり、`SetGlobalTransform`なら動きます（[物理propの操作](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)）。

### タグを付け外しする
レベルに置いた後の物にも、コードからタグを付けられます。`AddTag`が返す`tag_key`は、付けたその1個を外すための値です。

```verse
# 調べ終わった宝箱に印を付け、後で外す
Key := Chest.AddTag(searched_tag{})
if (Chest.ContainsTag[searched_tag]):
    ShowSearchedMark(Chest)
if (Chest.RemoveTag[Key]) {}
```

同じ種類のタグは何個でも付きます。`RemoveTag[Key]`が外すのは1個だけなので、種類ごと消すなら`RemoveAllTags[searched_tag]`を使います。タグの作り方と探し方は[tag](../../Verse/tag/README.md)と[has_tags](../../Verse/has_tags/README.md)にあります。

## 動きと注意点
- `GetTransform`と`GetGlobalTransform`は、同じ位置を違う型で返します。前者は`/UnrealEngine.com/Temporary/SpatialMath`のX・Y・Z、後者は`/Verse.org/SpatialMath`のForward・Left・Upです。新しく書くコードは後者にそろえると、entityの位置と混ぜて計算できます。
- 消された可能性のある物に`GetTransform`を呼ぶと、実行時エラーになります。先に`IsValid[]`で調べます。
- `MoveTo`を呼ぶと、再生中のアニメーションは止まります。
- `ContainsAllTags`は、空の配列を渡すと成功します。`ContainsAnyTag`は、空の配列では失敗します。
- `GetSimulationEntity[]`は、島の一番上にあるentityを返します。デバイスの中から、Scene Graphのentityを探し始める入口になります。取れないときは失敗します。
- タグの関数はv43.00以降、`/Verse.org/SpatialMath`の`transform`を渡す`TeleportTo`と`MoveTo`はv40.00以降にアップロードしたプロジェクトで使えます。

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

# Returns the simulation entity at the root of the experience this `creative_object` is operating within.
# * The simulation entity is the rootmost entity in an experience.
# * Fails if this `creative_object` is not operating in a context with a valid SimulationEntity.
(CreativeObject:creative_object).(/Fortnite.com/Devices:)GetSimulationEntity<native><public>()<transacts><decides>:entity
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetTransform` | 今の位置・回転・大きさを、X・Y・Zの型で返す。 |
| `TeleportTo` | 渡した位置と回転へ、すぐに移す。できなければ失敗する。 |
| `MoveTo` | 渡した位置と回転へ、秒数をかけて動かす。着くまで待つ。 |
| `GetGlobalTransform` | 今の位置・回転・大きさを、Forward・Left・Upの型で返す。 |
| `SetGlobalTransform` | 位置・回転・大きさをすぐに変える。 |
| `AddTag` | タグを付け、外すための`tag_key`を返す。 |
| `RemoveTag` | `tag_key`のタグを1個外す。無ければ失敗する。 |
| `RemoveAllTags` | 渡した種類のタグをすべて外す。1個も無ければ失敗する。 |
| `RemoveAllTagsExcept` | 渡した種類を残して、ほかのタグをすべて外す。外す物が無ければ失敗する。 |
| `ContainsTag` | 渡した種類のタグが付いていれば成功する。 |
| `ContainsAllTags` | 渡した種類がすべて付いていれば成功する。 |
| `ContainsAnyTag` | 渡した種類のどれかが付いていれば成功する。 |
| `GetSimulationEntity`（拡張） | 島の一番上にあるentityを返す。無ければ失敗する。 |
