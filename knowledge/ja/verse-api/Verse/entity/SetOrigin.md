# entity.SetOrigin

> 要約: 位置の基準を、親から別の相手に替えます。親子にしないまま、別の`entity`に付いてこさせたいときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

子にすると、位置と一緒に寿命もつながり、親がシーンから外れれば子も外れます。`SetOrigin`でつながるのは位置だけです。「台座に付いて動くけれど、台座と一緒に消えては困る」という物に向いています。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 目印の entity に付ける。注目している相手の上に浮かぶ
target_marker_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 120.0

    Follow<public>(Target:entity):void =
        Entity.SetOrigin(Target)
        # ここから Local は Target から見た位置になる
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Entity.SetLocalTransform(Offset)

    # その場に残して、付いていくのをやめる
    Release<public>():void =
        Entity.ResetOrigin()

    IsFollowing<public>()<transacts><decides>:void =
        Entity.GetOrigin[]
```

相手には`entity`をそのまま渡せます（v44.00から）。替えたあとの`SetLocalTransform`は、相手から見たずれになります。

## 動きと注意点
`ResetOrigin()`を呼ぶと、ワールドの位置・向き・大きさはそのままで、Localの値だけが親から見た値に変わります。v44.10で、親が原点以外にあり、90度回り、2倍の大きさのときも同じでした。親が動いている最中に外すなら、呼ぶ前に`GetGlobalTransform()`を覚えておき、あとで書き戻すと確実です。

`GetOrigin[]`は、設定していないときと`ResetOrigin()`のあとに失敗します。サンプルの`IsFollowing`のように、付いている最中かの判定に使えます。

digestのコメントには、基準が輪になる（AがBに、BがAに付く）と失敗すると書かれています。ただし宣言に`<decides>`が無く、呼んだ側で失敗を受け取れません。輪にならないように、付ける向きをあらかじめ決めておきます。

## 宣言
```verse
# Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set its origin. This method fails if it recognized dependency recursion.
(InEntity:entity).SetOrigin<native><public>(NewOrigin:origin)<transacts>:void
```
