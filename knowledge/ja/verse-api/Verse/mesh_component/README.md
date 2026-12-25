# mesh_component

> 要約: `entity`の位置にメッシュを表示し、当たり判定を持たせます。床や壁のような見える物だけでなく、「人が入ったか」を調べる範囲にもこれを使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
この型そのものを作るのではなく、`cube`や、プロジェクトに入れたメッシュごとに作られる派生の`component`を付けます。コードからは`GetComponent[mesh_component]`で、メッシュの種類を問わずに取り出せます。

見た目と当たり判定は別々に切り替えられます。目的ごとの組み合わせは次のとおりです。

| したいこと | `Visible` | `Queryable` |
| --- | --- | --- |
| 普通の床や壁 | `true` | `true` |
| 見えない壁 | `false` | `true` |
| 見えるけれど通り抜けられる飾り | `true` | `false` |
| 一時的に消した物 | `false` | `false` |

## 使い方
触れた人だけを数えて、しばらく消える的の例です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 当たり判定を重なり（Overlap）にしたメッシュと同じ entity に付ける
touch_target_component<public> := class<final_super>(component):
    @editable
    GoneSeconds:float = 5.0

    var HitCount:int = 0

    OnSimulate<override>()<suspends>:void =
        if (Mesh := Entity.GetComponent[mesh_component]):
            loop:
                Other := Mesh.EntityEnteredEvent.Await()
                if (Agent := Other.GetComponent[possessable_component].Agent?):
                    set HitCount += 1
                    Print("hit {HitCount}")
                    HideForAWhile(Mesh)

    HideForAWhile(Mesh:mesh_component)<suspends>:void =
        set Mesh.Visible = false
        set Mesh.Queryable = false
        defer:
            set Mesh.Visible = true
            set Mesh.Queryable = true
        Sleep(GoneSeconds)
```

渡される`Other`は、重なった相手の`entity`です。人かどうかは、キャラクターの`entity`に付いている`possessable_component`から`Agent?`をたどって調べます。物が触れただけなら、ここで外れます。

## 動きと注意点
**人がぶつかるかどうかを決めるのは`Queryable`です。** 名前からは`Collidable`を切りたくなりますが、`Collidable`だけを`false`にしても、人は乗れて、ぶつかります（v44.10）。`Queryable`を切ると、すり抜けると同時に`EntityEnteredEvent`も届かなくなります。

**範囲として使うメッシュは、当たり判定の設定が重なり（Overlap）の物にします。** 標準の`cube`のままでは、入ろうとした人が押し出されます。取り込んだメッシュに単純コリジョンが無いと、`EntityEnteredEvent`は届きません（v43.00）。最初から中にいた人のぶんも届かないことがあるので、開始時には位置で確かめます（[範囲検知の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)）。

**`Disable()`は、表示も当たり判定もまとめて止めます。** ただし`Visible`や`Queryable`の値は書き換えません。`Disable()`の間に`Visible`を読むと`true`のままで、`Visible`を`false`にした物は`Enable()`しても見えません（v44.00）。片方の方法に決めて切り替えると、混乱しません。

`CanAffectNavigation`は、NPCがこのメッシュを避けて歩くかに関わります。digestによると、効くのは人を止める当たり判定がある場合で、切るとNPCは避けて通らなくなります。

## 宣言
```verse
# Used to render a `mesh` at the location of this entity. A mesh is a set of polygons that can be used to represent shapes in the world such as:
# * foliage and terrain decorations
# * movers (for example, doors and lifts)
# * procedurally created buildings
# 
# Dependencies:
# * `transform_component` on the entity positions the mesh.
mesh_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables rendering of this mesh.
    Enable<native><override>():void

    # Disables rendering of this mesh.
    Disable<native><override>():void

    # Succeeds if the component is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # Enable/disable collision on this mesh. If enabled, meshes may collide in the physics simulation.
    var Collidable<public>:logic = external {}

    # Enable/disable spatial queries against this mesh. Disabling this field will also disable EntityEnteredEvent/EntityExitedEvent.
    var Queryable<public>:logic = external {}

    # Enable/disable visibility of this mesh.
    var Visible<public>:logic = external {}

    # When enabled, this mesh's collision can contribute to AI navigation. Still requires collision that blocks pawns. Use with care: NPCs will not route around meshes that do not affect navigation. Server-authoritative: this value is not replicated.
    var CanAffectNavigation<public>:logic = external {}

    # Triggered at the beginning of each tick when another entity first overlaps this entity.
    EntityEnteredEvent<native><public>:listenable(entity) = external {}

    # Triggered at the beginning of each tick when another entity is no longer overlapping this entity
    EntityExitedEvent<native><public>:listenable(entity) = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Collidable` | 物理シミュレーションでほかのメッシュとぶつかるか |
| `Queryable` | 人がぶつかるか、`FindOverlapHits`などの検索や出入りのイベントの対象になるか |
| `Visible` | 見えるか |
| `CanAffectNavigation` | NPCの経路の計算に入れるか。値はサーバーだけが持ち、クライアントにはレプリケートされません |
| `EntityEnteredEvent` | ほかの`entity`が重なり始めたときに、その`entity`を渡します |
| `EntityExitedEvent` | ほかの`entity`が離れたときに、その`entity`を渡します |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | `Disable()`で止めた表示と当たり判定を戻します |
| `Disable` | 表示と当たり判定をまとめて止めます |
| `IsEnabled` | `Disable()`されていなければ成功します。`Visible`は見ません |

## 関連
- [当たり判定の決まり](../../../uefn/02_SceneGraphDesign/MeshCollision.md)
- [範囲検知の設計](../../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
