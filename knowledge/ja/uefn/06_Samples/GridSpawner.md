# 格子状に並べて作る

> 要約: 床のマス目や的の並びなど、同じ物を縦横に何個も置きたいときのサンプルです。
> 対象: UEFN v44.10 ／ 確かさ: 未検証（コードは型チェックまで。UEFN では動かしていない）

## サンプル
（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/BasicShapes }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# この entity を角にして、格子状に子 entity を並べる
grid_spawner_component<public> := class<final_super>(component):
    # 前方向に並べる数
    @editable
    Rows<public>:int = 4

    # 左方向に並べる数
    @editable
    Columns<public>:int = 4

    # 中心どうしの間隔（cm）
    @editable
    Spacing<public>:float = 150.0

    # 並べるプレハブ。未設定なら標準の cube
    @editable
    CellPrefab<public>:?concrete_subtype(entity) = false

    # 作りすぎを防ぐ上限
    MaxPerSide:int = 20

    var Holder:?entity = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Build()

    OnEndSimulation<override>():void =
        Clear()
        (super:)OnEndSimulation()

    Build<public>():void =
        Clear()
        Root := entity{}
        Entity.AddEntities(array{Root})
        set Holder = option{Root}
        for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1):
            Cell := MakeCell()
            Root.AddEntities(array{Cell})
            Cell.SetLocalTransform(CellTransform(Row, Column))

    Clear<public>():void =
        if (Root := Holder?):
            Root.RemoveFromParent()
        set Holder = false

    MakeCell():entity =
        if (PrefabType := CellPrefab?):
            PrefabType{}
        else:
            Cell := entity{}
            Cell.AddComponents(array{cube{Entity := Cell}})
            Cell

    CellTransform(Row:int, Column:int)<reads>:transform =
        transform:
            Translation := vector3{Forward := Row * Spacing, Left := Column * Spacing}
```

## 全体の流れ
1. 開始時に`Build`が、まとめ役のentityを1つ作ります。
2. `Rows`×`Columns`ぶんのマスを作り、まとめ役の子にして位置を入れます。
3. 片付けは、まとめ役を外すだけです。

「何を置くか」は`MakeCell`、「どこに置くか」は`CellTransform`、「どのマスに置くか」は`Build`の`for`と分けています。見た目、並び方、間引き方を、それぞれ1か所の差し替えで変えられます。

## 解説
### 作った物は、まとめ役の下に置く
```verse
# 断片
        Root := entity{}
        Entity.AddEntities(array{Root})
        set Holder = option{Root}
```
作ったentityを1個ずつ配列に覚える代わりに、親を1つだけ覚えます。親がシーンから外れると子もまとめて外れるので、片付けは1回で済みます。この`Entity`にもともと付いている子と混ざらないのも利点です（[実行時のentity生成](../02_SceneGraphDesign/RuntimeEntityConstruction.md)）。

### Buildは、何度呼んでも同じ結果にする
```verse
# 断片
    Build<public>():void =
        Clear()
```
`Build`は`<public>`なので、ほかのcomponentから作り直しに使えます。先に`Clear`しないと、古い格子の上にもう1組重なり、覚えていた参照は新しい方に上書きされて、古い方を消せなくなります。`Clear`は`Holder`が空なら何もしないので、初回もそのまま通れます。

### 二重ループは、forに範囲を2つ並べる
```verse
# 断片
        for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1):
```
左が外側のループです。範囲は両端を含むので`- 1`が要ります。`Rows`が0や負の値なら範囲は空になり、何も作らないので、下限の`if`は要りません。上限だけを`Min`でつけています。

一部のマスを抜きたい場合は、同じ`for`に条件を足します。抜くマスには何もしないので、本体の`if`にするより、条件で`do`ごと飛ばす方が合っています（[for](../../verse-language/for.md)）。

### 作りすぎは、コード側の上限で止める
```verse
# 断片
    MaxPerSide:int = 20
```
数は縦と横の掛け算で増えるので、1桁の打ち間違いで数千個になります。上限を`@editable`にせず定数にしているのは、置く人が値を入れる段階で越えられないようにするためです。超えた指定はエラーにせず、20に丸めて作ります。

### プレハブはoptionで受けて、無くても動くようにする
```verse
# 断片
        if (PrefabType := CellPrefab?):
            PrefabType{}
        else:
            Cell := entity{}
            Cell.AddComponents(array{cube{Entity := Cell}})
            Cell
```
`if`が値を返すので、どちらの枝も`entity`を最後に置きます。`?concrete_subtype(entity)`は「生成できるentityの型」か未設定のどちらかです。`cube`は`Entity := Cell`で付け先を指定して作り、その`Cell`に足します。未設定でもcubeが並ぶので、プレハブを作る前に数と間隔を確かめられます。

### 親に足してから、親基準で置く
```verse
# 断片
            Cell := MakeCell()
            Root.AddEntities(array{Cell})
            Cell.SetLocalTransform(CellTransform(Row, Column))
```
`SetLocalTransform`は親を基準にした座標です。`CellTransform`は世界のどこに置くかを知らなくてよく、この格子を持つentityを動かしたり回したりしても、並びは保たれます。`SetGlobalTransform`で書く場合は、角の位置と向きを自分で掛け合わせることになります。

### 位置の計算は、生成と分けておく
```verse
# 断片
    CellTransform(Row:int, Column:int)<reads>:transform =
        transform:
            Translation := vector3{Forward := Row * Spacing, Left := Column * Spacing}
```
マス番号から位置を返すだけの関数です。中央寄せや段差のある並びは、この式を替えれば作れます。`Row`と`Column`は`int`ですが、`float`の`Spacing`と掛けた結果は`float`になります。

## 置き方
1. 並べ始めたい位置にentityを置き、`grid_spawner_component`を付けます。
2. `Rows`と`Columns`に数、`Spacing`に中心どうしの間隔（cm）を入れます。
3. 自分の見た目にしたい場合は、プレハブを`CellPrefab`に入れます。

## 「こうしたい」のとき
### 市松模様に置きたい

```verse
# 断片
for (Row := 0..Min(Rows, MaxPerSide) - 1, Column := 0..Min(Columns, MaxPerSide) - 1, Mod[Row + Column, 2] = 0):
    Cell := MakeCell()
    Root.AddEntities(array{Cell})
    Cell.SetLocalTransform(CellTransform(Row, Column))
```

`for`の条件に`Mod[Row + Column, 2] = 0`を足すと、1つおきになります。条件に合わないマスは飛ばされます。

### entityを中心にして並べたい

```verse
# 断片
CenteredTransform(Row:int, Column:int)<reads>:transform =
    transform:
        Translation := vector3:
            Forward := Row * Spacing - (Min(Rows, MaxPerSide) - 1) * Spacing * 0.5
            Left := Column * Spacing - (Min(Columns, MaxPerSide) - 1) * Spacing * 0.5
```

`Build`で`CellTransform`の代わりに`CenteredTransform`を呼びます。全体の半分だけ戻しています。

## 気をつけること
数は掛け算で増えます。20×20で400個なので、少ない数から重さを確かめてください。

作り直すときは、古いまとめ役を先に外します。`Build`の最初で`Clear`を呼んでいるのはそのためです。

cubeの大きさに対して`Spacing`が小さいと、重なります。

子entityを持つプレハブを`CellPrefab`に入れると、`OnBeginSimulation`の中で動かしたときに子が付いてこないことがあります（[OnBeginSimulation](../../verse-api/Verse/component/OnBeginSimulation.md)）。見た目が1か所に重なったら、最初の`Build`を`OnSimulate`の`Sleep(0.0)`の後へ移してください。

`PrefabType{}`は型チェックを通りますが、エディタのビルドは試していません。V3545が出たら[クラスと型の設計](../01_VerseLanguage/ClassAndTypeDesign.md)の6を見てください。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコードと、「こうしたい」の断片（サンプルに組み込んで確認）。
- 未検証: UEFNでの見た目、cubeの大きさ、多数生成したときの負荷。

## 関連
- [RuntimeEntityConstruction](../02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [OneComponentPerBasePerEntity](../02_SceneGraphDesign/OneComponentPerBasePerEntity.md)
- [PerformanceMemoryAndProfiling](../05_Tooling_AIWorkflow/PerformanceMemoryAndProfiling.md)
- [ObjectPool](ObjectPool.md)
