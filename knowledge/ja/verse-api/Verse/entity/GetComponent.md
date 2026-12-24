# entity.GetComponent

> 要約: 同じ`entity`に付いている`component`を、型を指定して1つ取り出します。無ければ失敗するので、`if`の条件に書いて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

隣の`component`に仕事を頼むときの、いちばん基本の入り口です。型は基底でもかまいません。`light_component`で探せば、`sphere_light_component`でも`spot_light_component`でも見つかります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 明かりと同じ entity に付ける。一定時間だけ点ける
timed_light_component<public> := class<final_super>(component):
    @editable
    LitSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        # light_component で探すので、明かりの種類は問わない
        if (Light := Entity.GetComponent[light_component]):
            Light.Enable()
            Sleep(LitSeconds)
            Light.Disable()
        else:
            Print("timed_light: no light on this entity")
```

付け忘れていてもエラーは出ず、`else`へ進むだけです。`else`で`Print`しておくと、「置いたのに動かない」の原因にすぐ気づけます。

## 動きと注意点
同じ基底の`component`は1つの`entity`に1つだけ、という決まりを守っていれば、どれが返るかで迷うことはありません（[同じ基底のcomponentは1つだけ](../../../uefn/02_SceneGraphDesign/OneComponentPerBasePerEntity.md)）。子や親に付いた物は対象外です。階層をまたぐなら`FindDescendantComponents`や`FindAncestorComponents`を使います。

`OnBeginSimulation`の中で取った相手は、まだ初期化が済んでいないことがあります。digestには「相手を同じ段階まで進めてから返す」とありますが、v43.00のセッションでは並び順で変わりました。`AddComponents`の配列で自分が先だと、相手はまだ`OnBeginSimulation`の前で、相手が先なら済んでいました。相手の準備が済んでいる前提の処理は、`OnSimulate`で`Sleep(0.0)`したあとに書きます。

## 宣言
```verse
# Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
# Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
# Fails if no component of `component_type` exists or can be accessed.
GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type
```
