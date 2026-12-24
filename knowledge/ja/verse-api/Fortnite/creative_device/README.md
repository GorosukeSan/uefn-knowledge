# creative_device

> 要約: 自分の仕掛けをVerseで書いて、レベルに置けるデバイスにするための基底クラスです。ゲームの開始と終了に合わせて処理を動かせます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
レベルに置いたボタンやトリガーをつないで、「押したら扉が開く」のようなルールをコードで書きたいときに継承します。ビルドすると、作ったクラスがコンテンツブラウザに出てくるので、レベルへドラッグして置きます。`@editable`のフィールドを付けておけば、つなぐ相手は詳細パネルで選べます。

entityに機能を足していく作り方（Scene Graph）なら、こちらではなく`component`を継承します。ボタンやタイマーなど、既存のデバイスをまとめる司令塔には`creative_device`が向いています。

## 使い方
書き始めるのは`OnBegin`です。ゲームが始まると呼ばれる関数で、`<suspends>`なので、中で`Sleep`や`Await`を使って待てます。イベントのサブスクライブもここで行います。片付けは`OnEnd`に書きます。

次の例は、開始から10秒たつと門のバリアを消し、ボタンが押されたら閉め直すデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

gate_timer_device := class(creative_device):

    @editable
    Gate:barrier_device = barrier_device{}

    @editable
    CloseButton:button_device = button_device{}

    @editable
    OpenDelaySeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        # 待つ前にサブスクライブして、待っている間もボタンを受け付ける
        set Subscriptions = array{CloseButton.InteractedWithEvent.Subscribe(OnClosePressed)}
        Sleep(OpenDelaySeconds)
        Gate.Disable()

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnClosePressed(Agent:agent):void =
        Gate.Enable()
```

サブスクライブを`Sleep`より先に書いているので、門が開くのを待っている10秒の間に押された分も届きます。順番を逆にすると、その分は届きません。ただし、この例は門を閉めるだけなので、待っている間に押しても、10秒たてば門は開きます。`OnEnd`でサブスクライブを解除しているのは、`OnBegin`がもう一度走ったときに、前のサブスクライブが残って二重に反応しないようにするためです（[サブスクライブの寿命](../../../uefn/01_VerseLanguage/SubscriptionLifecycle.md)）。

### 参加者を扱う
`OnBegin`は「誰か」を渡してくれません。参加者は`GetPlayspace().GetPlayers()`で取ります（`using { /Fortnite.com/Playspaces }`が要ります）。ここに入るのは、その時点で島にいる人だけです。途中参加の人にも同じ処理をしたい場合は、`GetPlayspace().PlayerAddedEvent()`もサブスクライブします（[参加とラウンド](../../../uefn/04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md)）。

### デバイス自身を動かす
すぐに移すなら`TeleportTo[]`か`SetGlobalTransform`、時間をかけて動かすなら[MoveTo](MoveTo.md)です。`TeleportTo[]`は失敗する可能性がある関数なので、移せなかったときの処理を`else`に書けます。`SetGlobalTransform`は失敗を知らせません。

位置を読む関数は2つあり、返す型が違います。`GetTransform`は`/UnrealEngine.com/Temporary/SpatialMath`の型（単位はcm、軸はX・Y・Z）、`GetGlobalTransform`は`/Verse.org/SpatialMath`の型（軸はForward・Left・Up）です。同じ場所を別の型で読んでいるだけなので、渡す先の関数に合わせて選びます。

### タグで目印を付ける
`AddTag`を使うと、「使用中」や「開封済み」のような目印を実行中に付けられます。付けたタグは`ContainsTag[]`で調べたり、[FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md)で探したりできます。

同じ型のタグを、1台に2個以上付けることもできます。`AddTag`が返す`tag_key`は「今付けた1個」を指す札です。その1個だけを外すなら`RemoveTag[Key]`、型でまとめて外すなら`RemoveAllTags[]`を使います。どちらも、外すものが無ければ失敗します。

## 動きと注意点
- `@editable`の相手をつなぎ忘れても、ビルドは通ります。何も反応しないときは、まず詳細パネルの設定を見てください。
- `OnEnd`の中で`spawn`した処理は、実行されないことがあります。終わりの処理は、待たずに済む形で`OnEnd`に直接書きます。
- 空の配列を渡すと、`ContainsAllTags[]`は成功し、`ContainsAnyTag[]`は失敗します。調べる型を実行中に集める場合は、1つも無いときの扱いを先に決めておきましょう。
- Scene Graph側のentityを触りたい場合は、`GetSimulationEntity[]`で一番上のentityを取って、そこからたどります。v44.00では`OnBegin`の中から取れました。

## 宣言
```verse
@predicts_compatible
# Inherit from this to create a custom creative device. Inherited classes will appear in the UEFN content browser the next time Verse compiles. Instances of your derived `creative_device` can then be placed in the island by dragging them from the content browser into the scene.
creative_device<native><public> := class<concrete>(creative_object_interface):
    # Override to add custom logic when the game experience begins.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # Override to add custom logic when the game experience ends. Any coroutines spawned inside `OnEnd` may never execute.
    OnEnd<native_callable><public>():void = external {}

    # Returns the transform of the `creative_device` with units in cm.
    GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}

    # Teleports the `creative_device` to the specified `Position` and `Rotation`.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

    # Moves the `creative_device` to the specified `Position` and `Rotation` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation, OverTime:float)<suspends>:move_to_result = external {}

    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Gets the global transform of this device.
    GetGlobalTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Sets the global transform of this device.
    SetGlobalTransform<public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
    TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}

    @available {MinUploadedAtFNVersion := 4000}
    # Moves the `creative_device` to the specified `Transform` over the specified time, in seconds. If an animation is currently playing on the `creative_device` it will be stopped and put into the `AnimationNotSet` state.
    MoveTo<public>(Transform:(/Verse.org/SpatialMath:)transform, OverTime:float)<suspends>:move_to_result = external {}

    # Shows this device in the world.
    Show<native><public>()<transacts>:void

    # Hides this device in the world.
    Hide<native><public>()<transacts>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Adds a `tag` instance to this device. Returns a `tag_key` that is uniquely associated with the added instance.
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
    # Succeeds if at least one tag of type `tag_type` is found on this device, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Fails if at least one type in `tag_types` cannot be found on this device, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    @available {MinUploadedAtFNVersion := 4300}
    # Succeeds if at least one of the types in `tag_types` is found on this device, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnBegin` | ゲームが始まると呼ばれる。上書きして開始時の処理を書く。中で待てる。 |
| `OnEnd` | ゲームが終わると呼ばれる。上書きして片付けを書く。 |
| `GetTransform` | 位置・回転・スケールを返す（単位はcm、`Temporary/SpatialMath`の型）。 |
| `TeleportTo` | 指定した位置と回転へすぐに移す。移せなければ失敗する。 |
| [MoveTo](MoveTo.md) | 指定した秒数をかけて移動する。着くまで待つ。 |
| `GetGlobalTransform` | ワールドでの位置・回転・スケールを返す（`Verse.org/SpatialMath`の型）。 |
| `SetGlobalTransform` | ワールドでの位置・回転・スケールを設定する。 |
| `Show` | このデバイスを表示する。 |
| `Hide` | このデバイスを隠す。 |
| `AddTag` | タグを1個付けて、その1個を指す`tag_key`を返す。 |
| `RemoveTag` | `tag_key`が指すタグを外す。外せなければ失敗する。 |
| `RemoveAllTags` | 指定した型のタグを全部外す。1個も無ければ失敗する。 |
| `RemoveAllTagsExcept` | 指定した型以外のタグを全部外す。1個も外せなければ失敗する。 |
| `ContainsTag` | 指定した型のタグが付いていれば成功する。 |
| `ContainsAllTags` | 渡した型のタグが全部付いていれば成功する。 |
| `ContainsAnyTag` | 渡した型のタグがどれか1つでも付いていれば成功する。 |
| `GetSimulationEntity`（拡張） | 体験の一番上にあるentityを返す。無い文脈では失敗する。 |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md)（拡張） | 指定した型のタグが付いたオブジェクトを順に返す。 |

## 関連
- [デバイスの探し方と配置](../../../uefn/04_Gameplay_Platform/DeviceReferenceAndLookup.md)
- [native_callable](../../../verse-language/native_callable.md)
