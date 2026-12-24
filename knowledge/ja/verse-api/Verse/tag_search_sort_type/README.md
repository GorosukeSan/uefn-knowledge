# tag_search_sort_type

> 要約: 古いタグ検索で、結果をタグの順に並べるかどうかを選ぶ列挙型です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

使う場所は、[tag_search_criteria](../tag_search_criteria/README.md)の`SortType`だけです。`tag_search_criteria`は非推奨なので、新しいコードでこの型を使うことはありません。

| 値 | 意味 |
| --- | --- |
| `Unsorted` | 並べ替えない |
| `Sorted` | タグで並べ替える。`SortType`を書かないとこちらになる |

今の`FindCreativeObjectsWithTag`には、並び順の指定がありません。決まった順で処理したいときは、結果を配列に移してから、番号や距離で自分で並べ替えます。

## 宣言
```verse
tag_search_sort_type<native><public> := enum:
    Unsorted
    Sorted
```

## 関連
- [generator](../generator/README.md)
