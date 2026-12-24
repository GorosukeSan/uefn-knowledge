# tag_search_criteria

> 要約: 「この目印が必要」「これは除く」と条件を組んで探すための、古い検索の設定です。v44.10では非推奨なので、新しいコードでは`FindCreativeObjectsWithTag`を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

## 書き直し方
今の`FindCreativeObjectsWithTag`は、目印の型を1つだけ受け取ります。条件が複数あるときは、1つ目で探して、残りを`for`の条件で絞り込みます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

trap_tag := class(tag){}
broken_tag := class(tag){}

trap_switch_device := class(creative_device):

    OnBegin<override>()<suspends>:void =
        for:
            Found : FindCreativeObjectsWithTag(trap_tag)
            Trap := trigger_device[Found]
            not Trap.ContainsTag[broken_tag]
        do:
            Trap.Enable()
```

| 古いフィールド | 今の書き方 |
| --- | --- |
| `RequiredTags`（全部必要） | 1つ目を検索に渡し、残りを`ContainsTag[]`か`ContainsAllTags[]`で調べる |
| `PreferredTags`（どれか1つ。`RequiredTags`が空のときだけ使われる） | 親の目印を作って、それで探す |
| `ExclusionTags`（除く） | `not Device.ContainsTag[…]` |
| `SortType` | 並べ替えは自分で書く（古い方は、省くと`Sorted`） |

「どれか1つ」で探すことが多いなら、目印に共通の親を作っておくのがオススメです。検索1回で全部見つかります（[tag](../tag/README.md)）。

## 宣言
```verse
@deprecated {Message := "`tag_search_criteria` is part of the old tag API. Use `FindCreativeObjectsWithTag` with a `tag` type instead."}
# Advanced tag search criteria
tag_search_criteria<native><public> := class:
    # Tags required to be on the object.
    RequiredTags<native><public>:[]tag = external {}

    # Tags that are used if no required tags are specified. These are treated as if any of them will do.
    PreferredTags<native><public>:[]tag = external {}

    # Tags that may NOT be on the object. All items with these tags are excluded from the search.
    ExclusionTags<native><public>:[]tag = external {}

    # Flag to request sorting the results by tag.
    SortType<native><public>:tag_search_sort_type = external {}
```

## 関連
- [has_tags](../has_tags/README.md)
