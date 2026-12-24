# transform_component

> 要約: `entity`の位置・向き・大きさを持つ部品です。普段は直接触らず、[Entity.SetGlobalTransform](../entity/SetGlobalTransform.md)や`SetLocalTransform`から読み書きします。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
自分で名前を出すのは、コードで`entity`を作るときです。`entity{}`は、作った時点ではこの部品を持っていません（v44.00）。最初から場所を決めておきたいなら、ほかの部品と一緒に渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 置いた場所の少し上に、明かりを 1 つ作る
overhead_light_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 250.0

    var HasLamp:logic = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # シーンに入り直したときに、2つ目を作らない
        if (not HasLamp?):
            set HasLamp = true
            AddLamp()

    AddLamp():void =
        Lamp := entity{}
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Lamp.AddComponents(array{
            transform_component{Entity := Lamp, LocalTransform := Offset},
            sphere_light_component{Entity := Lamp}})
        Entity.AddEntities(array{Lamp})
```

渡すのは`LocalTransform`です。`GlobalTransform`を書いても、`LocalTransform`から計算し直した値で上書きされます。

## 動きと注意点
`LocalTransform`は、親から見た位置です。`Origin`を設定している間は、親の代わりにその相手から見た位置になります（[SetOrigin](../entity/SetOrigin.md)）。親を動かすと子の`GlobalTransform`は変わりますが、`LocalTransform`は変わりません。

[keyframed_movement_component](../keyframed_movement_component/README.md)で動かしている`entity`には書き込まないようにします。同じ位置を2つの処理が書くことになります。

## 宣言
```verse
# Stores the transforms for an entity, which are used to position the entity.
transform_component<native><public> := class<final><final_super>(component):
    # Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform
    var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # LocalTransform to its parent/origin
    var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # alternate origin than the default parent entity
    var Origin<public>:?origin = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `GlobalTransform` | ワールドの中での位置・向き・大きさ |
| `LocalTransform` | 親か`Origin`から見た位置・向き・大きさ |
| `Origin` | 親の代わりに基準にする相手 |
