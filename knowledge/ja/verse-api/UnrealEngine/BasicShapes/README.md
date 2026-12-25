# BasicShapes（モジュール）

> 要約: 箱・球・板・円すい・円柱を、メッシュを用意せずにVerseから出せるモジュールです。試作の壁や床、仮の目印に使います。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/BasicShapes`

## 使いどころ
仕組みを先に動かしたいときの仮の見た目として便利です。どれも[mesh_component](../../Verse/mesh_component/README.md)を継承しているので、`Visible`や`EntityEnteredEvent`など、普通のメッシュと同じ物が使えます。

マテリアルを入れ替えるフィールドはありません（v44.10）。色や模様を付けたい物は、自分のメッシュをプロジェクトに取り込んで使います。継承もできないので、機能を足すときは同じ`entity`に別のcomponentを付けます。

| 型 | 形 |
| --- | --- |
| `cube` | 箱。1辺100 cm |
| `sphere` | 球 |
| `plane` | 板 |
| `cone` | 円すい |
| `cylinder` | 円柱 |

## 使い方
行き先に細い柱を立てて、目印にする例です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 指定した地面の位置に柱を 1 本だけ立てる目印。通り抜けられる
pillar_marker_component<public> := class<final_super>(component):
    var Pillar<private>:?entity = false

    # もう立っていれば、新しい場所へ移す
    ShowAt<public>(Position:vector3):void =
        Hide()
        NewPillar := entity{}
        # 見た目だけにして、何にも当たらないようにする
        Shape := cylinder:
            Entity := NewPillar
            Collidable := false
            Queryable := false
        NewPillar.AddComponents(array{Shape})
        Entity.AddEntities(array{NewPillar})
        PillarTransform := transform:
            # 高さは 100 cm の 5 倍。原点が中心なので、半分の 250 cm 上げる
            Translation := Position + vector3{Up := 250.0}
            # 細長くする
            Scale := vector3{Forward := 0.3, Left := 0.3, Up := 5.0}
        NewPillar.SetGlobalTransform(PillarTransform)
        set Pillar = option{NewPillar}

    Hide<public>():void =
        if (Current := Pillar?):
            Current.RemoveFromParent()
        set Pillar = false

    OnEndSimulation<override>():void =
        Hide()
        (super:)OnEndSimulation()
```

順番は、`entity`を作る → 形を付ける → 親に足す → 位置を入れる、です。`Entity := NewPillar`のように、付け先の`entity`を作るときに渡します。

何個も並べる例は、[格子状に並べて作る](../../../uefn/06_Samples/GridSpawner.md)にあります。

## 動きと注意点
何も指定しなければ、見えて、ぶつかり、検索にも掛かる状態で出ます。目印や飾りには、サンプルのように`Collidable`と`Queryable`を`false`にします。

人が入ったかを`EntityEnteredEvent`で調べる範囲には向きません。ぶつかる当たり判定なので、入ろうとした人が押し出されます。範囲には、当たり判定の設定を重なり（Overlap）にした自分のメッシュを使います。

`cube`は拡大率1で1辺100 cm、原点は中心です。`sphere`・`cylinder`・`cone`も、原点から上の端まで50 cmです（v44.10）。床に置くときは、高さを50 cm上げないと半分埋まります。大きさは`transform`の`Scale`で変え、当たり判定も一緒に変わります（v43.12）。たとえば4 m四方で厚さ20 cmの床は、`Scale`を4・4・0.2にします。

出した直後に`FindOverlapHits`などで調べたいときは、`Sleep(0.0)`で1フレーム待ってから呼びます。

## 宣言
```verse
# Module import path: /UnrealEngine.com/BasicShapes
BasicShapes<public> := module:
    using {/Verse.org/SceneGraph}
    cube<public> := class<final><public>(mesh_component):
    sphere<public> := class<final><public>(mesh_component):
    plane<public> := class<final><public>(mesh_component):
    cone<public> := class<final><public>(mesh_component):
    cylinder<public> := class<final><public>(mesh_component):
```

## 関連
- [実行時のentity生成](../../../uefn/02_SceneGraphDesign/RuntimeEntityConstruction.md)
