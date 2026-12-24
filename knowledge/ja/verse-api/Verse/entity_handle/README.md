# entity_handle

> 要約: 「どの`entity`か」を指す参照です。`GetEntity[]`で、指している`entity`を取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
当たり判定の結果や、視覚と聴覚のイベントで、相手を知らせるために届きます。受け取ったらすぐに`GetEntity[]`で取り出して、あとは`entity`として扱います。

## 使い方
次の例は、参照が指している相手が今もシーンにいれば、シーンから外します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

RemoveTarget(Handle:entity_handle):void =
    if:
        Target := Handle.GetEntity[]
        Target.IsInScene[]
    then:
        Target.RemoveFromParent()
```

[component_handle](../component_handle/README.md)と[mesh_part_handle](../mesh_part_handle/README.md)は、この型を継承しています。この関数には、そのどちらも渡せます。反対に、受け取った`entity_handle`がメッシュの参照かどうかは、`mesh_part_handle[Handle]`とキャストして調べられます。

## 動きと注意点
- シーンから外した相手でも、`GetEntity[]`は成功します（v43.12とv44.00）。触る前に`IsInScene[]`で確かめます。
- 参照どうしは比べられず、`map`のキーにもできません。相手ごとに何かを覚えておくなら、取り出した`entity`のほうをキーにします。
- `entity_handle{}`のようには作れません（エラーV3593）。自分の`entity`から作るときは`MakeEntityHandle(Entity)`を使います。実験的な機能なので、使うと島を公開できません（v44.10）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetEntity](GetEntity.md) | 指している`entity`を返す。取り出せなければ失敗する |

## 関連
- [component_handle](../component_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
