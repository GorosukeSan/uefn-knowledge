# component_handle.GetComponent

> 要約: 参照が指している`component`を返します。取り出せないときは失敗します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/component_handle(t)`

## 使い方
当たったメッシュの色を変える、明かりを消す、のように、相手の`component`を操作したいときに呼びます。どの`entity`かが分かればよいだけなら、[GetEntity](../entity_handle/GetEntity.md)で足ります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 重なっているメッシュを、すべて見えなくする
HideOverlapping(Center:entity):void =
    for:
        Hit : Center.FindOverlapHits()
        Mesh := Hit.TargetMeshHandle.GetComponent[]
        Mesh.IsInScene[]
    do:
        set Mesh.Visible = false
```

[mesh_part_handle](../mesh_part_handle/README.md)から取れるのは`mesh_component`です。自分で作ったメッシュの型として扱いたいときは、もう一度キャストします。

## 動きと注意点
失敗するのは、次の場合です（v43.12）。

- 相手がキャラクターのように、メッシュではない`component`だった。このときも`GetEntity[]`は成功します。
- `collision_sphere`などの形を渡して検索したときの、`SourceMeshHandle`。形には`component`が無いためです。

シーンから外した相手でも成功します。参照を取っておいた場合は、上の例のように`IsInScene[]`を確かめてから使います。

## 宣言
```verse
# /Verse.org/SceneGraph/component_handle(t)
GetComponent<public>()<decides><reads>:t = external {}
```
