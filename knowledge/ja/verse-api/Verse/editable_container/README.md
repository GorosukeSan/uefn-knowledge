# editable_container

> 要約: 配列の項目で、エディターから要素を並べ替えられるかどうかを決める属性です。順番に意味がある一覧に使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
要素の追加と削除は`@editable`だけでもできます。この属性は、巡回する地点やウェーブの順番のように、並び順が動きを左右する配列で`AllowReordering := true`と書いて使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

light_step := struct<concrete>:
    @editable
    Label:string = ""

    # 次へ進むまでの秒数
    @editable
    Seconds:float = 1.0

light_sequence_component<public> := class<final_super>(component):

    # 上から順に実行する
    @editable_container:
        AllowReordering := true
    Steps:[]light_step = array{}

    OnSimulate<override>()<suspends>:void =
        for (Step : Steps):
            Print("{Step.Label}")
            Sleep(Step.Seconds)
```

配列が空のときも動くように書いておきます。`Steps[0]`のように番号で取り出すと、要素が無いときは失敗するので、`if`の条件で受けてください。

`AllowReordering`を`false`にするのは、あとから番号で参照していて、順番を入れ替えられると困る配列です。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_container<public> := class<final><computes>(editable):
    # If true, allows reordering of the container elements in the editor.
    AllowReordering<public>:logic = external {}
```

## 関連
- [editable（属性の選び方）](../editable/README.md)
- [一覧を子entityで持つ方法](../../../uefn/02_SceneGraphDesign/ChildEntitiesAsData.md)
- [learn: 配列を設定する](https://learn.gorosuke.net/verse-docs/attribute/editable-container/)
