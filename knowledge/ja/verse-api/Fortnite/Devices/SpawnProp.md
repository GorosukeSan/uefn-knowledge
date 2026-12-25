# Devices.SpawnProp

> 要約: アセットからpropを1個出します。出したpropと、うまくいったかどうかの結果をタプルで返します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
飛び出すコインや、プレイヤーが置く足場のように、数や場所がゲームの途中で決まる物に使います。最初から場所が決まっているなら、レベルに置いた[creative_prop](../creative_prop/README.md)を`Show`と`Hide`で切り替える方が簡単です。

## 使い方
次の例は、ボタンを押すたびに足場を一つ出し、3つを超えたら古い物から消します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

platform_builder_device := class(creative_device):

    @editable
    BuildButton:button_device = button_device{}

    @editable
    PlatformAsset:creative_prop_asset = DefaultCreativePropAsset

    @editable
    MaxPlatforms:int = 3

    var Platforms:[]creative_prop = array{}

    var BuiltCount:int = 0

    OnBegin<override>()<suspends>:void =
        loop:
            BuildButton.InteractedWithEvent.Await()
            BuildNext()

    BuildNext():void =
        # 1 段ごとに 2 メートル先、1 メートル上へ置く
        Step := BuiltCount * 1.0
        Base := GetGlobalTransform()
        Position := Base.Translation + vector3{Forward := 200.0 * Step, Left := 0.0, Up := 100.0 * Step}
        SpawnResult := SpawnProp(PlatformAsset, Position, Base.Rotation)
        if (Platform := SpawnResult(0)?):
            set BuiltCount += 1
            set Platforms += array{Platform}
            RemoveOldest()

    RemoveOldest():void =
        if:
            Platforms.Length > MaxPlatforms
            Oldest := Platforms[0]
            Rest := Platforms.RemoveElement[0]
        then:
            Oldest.Dispose()
            set Platforms = Rest
```

返ってくるのはタプルなので、`SpawnResult(0)`でprop、`SpawnResult(1)`で[spawn_prop_result](../spawn_prop_result/README.md)を取り出します。propは`?creative_prop`なので、出せなかったときのために`?`で確かめます。

`SpawnProp`の呼び出しを`if`の条件に入れず、先に変数で受けているのは、失敗したときに理由を調べられるようにするためです。

古い物を消しているのは、出せる数に上限があるためです。1台のデバイスで100個、島全体で200個を超えると、`TooManyProps`が返ります。使い終わった物は`Dispose`で消します。

## 動きと注意点
- 位置と回転を渡す形なら、アセットで決めた大きさで出ます。`transform`を渡す形では、アセット側の大きさが1倍に戻りました（v43.10）。大きさを付けたアセットでは、位置と回転の方を使います。
- 位置にNaNが入っていると、何も出ずに`InvalidSpawnPoint`が返りました（v44.00）。
- 島から遠く離れた位置を渡しても、`Ok`が返りました（v44.00）。結果が`Ok`でも、見える所に出たとは限りません。
- `/Verse.org/SpatialMath`の型を渡す形は、v44.00以降にアップロードしたプロジェクトで使えます。

## 宣言
```verse
# Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The relative scale defined in the `creative_prop_asset` will be applied upon spawn.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts>:tuple(?creative_prop, spawn_prop_result)

# Spawns a `creative_prop` at the specified `Transform`. `Units are in cm.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts>:tuple(?creative_prop, spawn_prop_result)

@available {MinUploadedAtFNVersion := 4400}
# Spawns a `creative_prop` at the specified `Transform`. Units are in cm.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Transform:(/Verse.org/SpatialMath:)transform)<transacts>:tuple(?creative_prop, spawn_prop_result)

@available {MinUploadedAtFNVersion := 4400}
# Spawns a `creative_prop` at the specified `Position` and `Rotation`. `Position` and `Rotation` units are in cm. The relative scale defined in the `creative_prop_asset` will be applied upon spawn.
# Returns tuple:
# 0: Instance of a `creative_prop`. False if no `creative_prop` could be created. See `spawn_prop_result` for failure cases.
# 1: Success or failure results.
SpawnProp<native><public>(Asset:creative_prop_asset, Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts>:tuple(?creative_prop, spawn_prop_result)
```
