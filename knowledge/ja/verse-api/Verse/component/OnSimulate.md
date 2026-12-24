# component.OnSimulate

> 要約: `component`が動いている間の処理を書く関数です。`<suspends>`なので、`Sleep`や`Await`で待ちながらループできます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

`component`が外れると自動で止まります。自分で止める仕組みを書かなくてよいのが、`spawn`で別に走らせるより楽なところです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 足場の entity に付ける。出たり消えたりをくり返す
blinking_platform_component<public> := class<final_super>(component):
    @editable
    SolidSeconds:float = 3.0

    @editable
    GoneSeconds:float = 1.5

    OnSimulate<override>()<suspends>:void =
        Sleep(0.0)
        if (Mesh := Entity.GetComponent[mesh_component]):
            # どこで止められても、足場がある状態に戻す
            defer:
                SetSolid(Mesh, true)
            loop:
                SetSolid(Mesh, true)
                Sleep(SolidSeconds)
                SetSolid(Mesh, false)
                Sleep(GoneSeconds)

    SetSolid(Mesh:mesh_component, IsSolid:logic):void =
        set Mesh.Visible = IsSolid
        set Mesh.Queryable = IsSolid
```

最初の`Sleep(0.0)`は、隣の部品や子孫の準備がそろうまで1フレーム待つためのものです。何も待たずに`SendDown`したり、ほかの部品の状態を読んだりすると、相手がまだ始まっていないことがあります。

## 動きと注意点
関数の最後まで進むと、そこで終わります。自動でくり返されることはないので、動かし続けたいなら`loop`にして、中に必ず待つ式を入れます。

一方で、`entity`を別の親に移したときや、アイテムをインベントリに入れたときは、最初からもう一度始まります（v44.10）。冒頭で「元の位置」などを覚える処理は、2回目に上書きしないように書いておきます。

後片付けは`defer`に書けます。止められるときは、この`defer`が先、`OnEndSimulation`があとの順です。ただし、`defer`と同じ関数に`race`や`sync`を直接書くのは避けます。Verse VMを使わないセッションでは、そこで待っている間に止められると、`defer`が実行されません（v44.10）。`race`は別の関数に出して呼びます。

自分の`entity`を`RemoveFromParent()`すると、この関数もそこで止まります。

## 宣言
```verse
# Called when the component begins simulating within the scene.
# * Use this to add asynchronous/suspends update logic for a component.
# * `OnBeginSimulation` is guaranteed to run before `OnSimulate`.
# * `OnSimulate` will be cancelled before `OnEndSimulation`
OnSimulate<native_callable><protected>()<suspends>:void = external {}
```

## 関連
- [deferによる後片付け](../../../uefn/01_VerseLanguage/DeferCleanup.md)
- [componentの寿命](../../../uefn/02_SceneGraphDesign/ComponentLifecycle.md)
