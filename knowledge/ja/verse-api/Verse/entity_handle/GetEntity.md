# entity_handle.GetEntity

> 要約: 参照が指している`entity`を返します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph/entity_handle`

## 使い方
検索の結果や視覚や聴覚のイベントを受け取ったら、まずこれで`entity`にします。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 進む先で最初に当たる、今もシーンにいる相手
FindFirstAhead(Mover:entity, Displacement:vector3)<transacts><decides>:entity =
    Others := for:
        Hit : Mover.FindSweepHits(Displacement)
        Other := Hit.TargetMeshHandle.GetEntity[]
        Other.IsInScene[]
    do:
        Other
    Others[0]
```

キャラクターに当たった場合は、キャラクターの`entity`が返ります。`fort_character`の`GetEntity[]`で取れる物と同じです。

## 動きと注意点
シーンから外した相手でも成功します（v43.12とv44.00）。成功したことと、まだそこにいることは別なので、触る前に`IsInScene[]`を確かめます。

`collision_sphere`などの形を渡して検索したとき、`SourceMeshHandle`から取れるのは、呼んだ`entity`ではなくシミュレーションの`entity`でした（v43.12）。「自分」が必要なら、参照からではなく、呼ぶ側で持っている`entity`を使います。

## 宣言
```verse
# /Verse.org/SceneGraph/entity_handle
GetEntity<public>()<decides><reads>:entity = external {}
```
