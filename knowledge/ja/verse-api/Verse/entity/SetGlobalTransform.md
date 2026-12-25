# entity.SetGlobalTransform

> 要約: `entity`をワールドの位置・回転・大きさで置きます。「この地点に出す」「あの物の足元に移す」のように、行き先がワールドの座標で分かっているときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# 物を決めた場所へ順番に移す
relocator_component<public> := class<final_super>(component):
    # 行き先に置いた目印の entity
    @editable
    Destinations:[]entity = array{}

    @editable
    StaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        for (Destination : Destinations):
            Sleep(StaySeconds)
            MoveTo(Destination.GetGlobalTransform().Translation)

    # 位置だけを差し替えて、回転と大きさは残す
    MoveTo(Position:vector3):void =
        var NewTransform:transform = Entity.GetGlobalTransform()
        set NewTransform.Translation = Position
        Entity.SetGlobalTransform(NewTransform)
```

`transform`を新しく作って渡すと、回転と大きさまで初期値になります。今の値を取ってから位置だけ差し替えると、向きと大きさが残ります。

## 使い分け
親からのずれで考えるなら`SetLocalTransform`が楽です。時間をかけてなめらかに動かすなら、毎フレームこの関数を呼ぶより、[keyframed_movement_component](../keyframed_movement_component/README.md)に動きを渡す方が簡単です。

人の位置もこの関数で移せますが、移せなかったことが失敗として分かる`TeleportTo[]`を先に使います。どちらも、行き先が床から浮いていると、出発した側へ引き戻されることがあります。行き先は床の高さに合わせ、着いた位置を確かめてください（[プレイヤーのテレポート・向き変更・スタシス](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)の1）。

## 動きと注意点
キャラクターの`entity`に書くと、視点の向きも一緒に変わります（v44.00のリリースノート）。

親を動かした直後に、同じフレームで子の`GetGlobalTransform()`を読むと、古い値が返りました（v43.00）。子の新しい位置を使う処理は、`Sleep(0.0)`などで1フレーム以上待ってから書きます。

実行中に作ったプレハブを`OnBeginSimulation`の中で動かすと、子が元の場所に取り残されました（v43.00）。`OnSimulate`の`Sleep(0.0)`のあとに動かせば、子も付いてきます。

`transform_component`が無ければ自動で付きます。ただし`<predicts>`のコードをクライアントで実行しているときは付けられないので、先に付けておきます。

digestによると、`<predicts>`のクライアントからの書き込みが受け付けられない相手もあります。キャラクターの移動のように別の仕組みが動かしている物と、自分か祖先が`SetOrigin`で別の物に付いている物です。

## 宣言
```verse
# Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
(InEntity:entity).SetGlobalTransform<native><public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts><predicts>:void
```
