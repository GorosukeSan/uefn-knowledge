# entity.FindDescendantComponents

> 要約: 自分と子孫に付いている、指定した型の`component`を全部集めます。親の`component`から、下に並んだ部品をまとめて動かすときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

`@editable`の配列に部品を1つずつ登録する方法と比べると、部品を複製して子に置くだけで仲間に入るのが利点です。逆に、決まった1つだけを相手にするなら`@editable`で指した方が、関係がはっきりします。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 照明をまとめる親に付ける。下の明かりを全部まとめて切り替える
light_group_component<public> := class<final_super>(component):
    @editable
    BlackoutSeconds:float = 3.0

    # 停電させて、時間がたったら戻す
    Blackout<public>()<suspends>:void =
        for (Light : Entity.FindDescendantComponents(light_component)):
            Light.Disable()
        Sleep(BlackoutSeconds)
        for (Light : Entity.FindDescendantComponents(light_component)):
            Light.Enable()

    # 1 つだけ欲しいときは配列にしてから取る。無ければ失敗
    FirstLight<public>()<transacts><decides>:light_component =
        Lights := for (Light : Entity.FindDescendantComponents(light_component)):
            Light
        Lights[0]
```

結果は`generator`で、インデックスでは読めません。1つだけ欲しいときは、サンプルの`FirstLight`のように`for`で配列にしてから`[0]`を取ります。0個でも失敗はせず、`for`が1回も回らないだけです。

## 動きと注意点
自分に付いた`component`も結果に入ります。動かす側と部品が同じ型の`component`を持つ作りでは、自分を2重に処理しないように外してください。

型は派生も含めて一致し、順番は決まっていません。左から順に点灯させるような演出では、部品側に番号の`@editable`を持たせて並べ替えます。

見るのは、呼んだ時点の階層だけです。あとから足した部品は入らないので、実行中に増減するなら使うたびに呼び直します。

下の部品から、上にある親の`component`を探すなら、逆向きの`FindAncestorComponents`を使います。こちらは自分を含みません。

## 宣言
```verse
# Finds all components attached to descendant entities to and including `InEntity` of type `component_type`.
# The order of the returned components is unspecified and subject to change.
(InEntity:entity).FindDescendantComponents<native><public>(component_type:castable_subtype(component))<transacts><predicts>:generator(component_type)
```
