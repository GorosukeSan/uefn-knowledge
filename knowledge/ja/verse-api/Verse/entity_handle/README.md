# entity_handle

> 要約: entityを指す参照。中身のentityは`GetEntity[]`で取り出す。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
検索の結果やイベントが、「どのentityか」を知らせるために渡してきます。entityそのものではないので、`GetEntity[]`で取り出してから使います。

受け取ってすぐ取り出すのが普通です。handleは比較できず、mapのキーにもできません。相手ごとに何かを覚えたい場合は、取り出した`entity`の方をキーにします。

## 使い方
手に入る場所は、主に次の3つです。

- `overlap_hit`・`sweep_hit`・`collision_hit`の`SourceMeshHandle`と`TargetMeshHandle`。型は、派生の`mesh_part_handle`です
- 感覚のイベントの`DetectedEntity`と、emitterの`GetRepresentedEntity()`（v44.00から）
- [MakeEntityHandle](../SceneGraph/MakeEntityHandle.md)で、entityから自分で作る（v44.00から、experimental）

`component_handle(t)`と`mesh_part_handle`は`entity_handle`の派生なので、この型の引数にそのまま渡せます。反対に、`mesh_part_handle[Handle]`のようにキャストで戻すこともできます。

## 動きと注意点
シーンから外した相手のhandleでも、`GetEntity[]`は成功しました（v43.12とv44.00）。取り出せたからといって、まだシーンにいるとは限りません。触る前に`IsInScene[]`を確かめてください。

`entity_handle{}`のように直接作ることと、継承することはできません（エラー3593）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Refers to an entity without granting access to it.
entity_handle<public> := class<computes><epic_internal>:
    # Returns the entity this handle refers to. Fails if the entity is not accessible.
    GetEntity<public>()<decides><reads>:entity = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| [GetEntity](GetEntity.md) | 指しているentityを返す。取り出せなければ失敗する。 |

## 関連
- [component_handle](../component_handle/README.md)
- [mesh_part_handle](../mesh_part_handle/README.md)
