# prop_spawner_base_device

> 要約: 決まった物を出したり、出した分をまとめて消したりするデバイスの親の型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れない型で（`<epic_internal>`）、[physics_boulder_device](../physics_boulder_device/README.md)と[physics_tree_device](../physics_tree_device/README.md)が受け継いでいます。好きなpropを好きな場所に出したいなら、[SpawnProp](../Devices/SpawnProp.md)を使います。

## 使い方
引数の型をこの親にしておくと、岩も木も同じ関数で扱えます。次の例は、ボタンで仕掛けをすべて片付けて、置き直します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

trap_reset_device := class(creative_device):

    @editable
    ResetButton:button_device = button_device{}

    @editable
    Boulders:[]physics_boulder_device = array{}

    @editable
    Trees:[]physics_tree_device = array{}

    OnBegin<override>()<suspends>:void =
        loop:
            ResetButton.InteractedWithEvent.Await()
            for (Boulder : Boulders):
                Replace(Boulder)
            for (Tree : Trees):
                Replace(Tree)

    # 岩でも木でも受け取れる
    Replace(Spawner:prop_spawner_base_device):void =
        Spawner.DestroyAllSpawnedObjects()
        Spawner.SpawnObject()
```

`DestroyAllSpawnedObjects`が消すのは、そのデバイスが出した物だけです。ほかのデバイスが出した物や、レベルに置いた物は残ります。

[physics_boulder_device](../physics_boulder_device/README.md)では、消えるのは転がり出した岩だけで、台座の岩は残ります。その岩も、続けて`SpawnObject`を呼べば新しい物と入れ替わります。

## 宣言
```verse
# Base class for devices that spawn a prop object.
prop_spawner_base_device<public> := class<abstract><epic_internal>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Spawns the prop associated with this device.
    SpawnObject<public>():void = external {}

    # Destroys all props spawned from this device.
    DestroyAllSpawnedObjects<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `SpawnObject` | 決まった物を一つ出す。 |
| `DestroyAllSpawnedObjects` | このデバイスが出した物をすべて消す。 |
