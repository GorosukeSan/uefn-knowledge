# physics_object_base_device

> 要約: 転がる岩や倒れる木など、物理で動く仕掛けに共通する親の型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
この型を直接作ることはできません（`<epic_internal>`）。`@editable`には、受け継いだ[physics_boulder_device](../physics_boulder_device/README.md)か[physics_tree_device](../physics_tree_device/README.md)を書きます。

自分だけの関数は持っていません。岩にも木にも使える`SpawnObject`や`DestroyAllSpawnedObjects`は、さらに親の[prop_spawner_base_device](../prop_spawner_base_device/README.md)から来ています。

置いたpropを物理で動かしたいだけなら、このデバイスではなく[creative_prop](../creative_prop/README.md)に力を加えます。

## 宣言
```verse
# Base class for various physics-based gameplay elements (e.g. boulders/trees).
physics_object_base_device<public> := class<abstract><epic_internal>(prop_spawner_base_device):
```
