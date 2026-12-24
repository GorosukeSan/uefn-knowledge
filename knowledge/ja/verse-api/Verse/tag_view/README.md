# tag_view
> 要約: 古いタグAPIで、付いているタグを調べるためのinterfaceです。いまは非推奨で、[has_tags](../has_tags/README.md)を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

## 書き換え方
`GetTags()`で`tag_view`を取り出す手順が無くなり、デバイスやentityに直接聞く形になりました。

| 古い書き方 | いまの書き方 |
| --- | --- |
| `Device.GetTags().Has[my_tag{}]` | `Device.ContainsTag[my_tag]` |
| `Device.GetTags().HasAll[array{a_tag{}, b_tag{}}]` | `Device.ContainsAllTags[...]` |

タグの値ではなく型を渡す点が変わっています。例は[has_tags](../has_tags/README.md)にあります。

## 動きと注意点
どの関数も、付いているタグの親も含めて調べます。子のタグが付いていれば、親のタグで聞いても成功します。逆に、親のタグしか付いていないところへ子のタグで聞くと失敗します。

空の配列を渡したときは、`HasAny`は必ず失敗し、`HasAll`は必ず成功します。条件の配列を組み立てて渡す場合は、空のときの扱いを先に決めておきます。

## 宣言
```verse
@deprecated {Message := "`tag_view` is part of the old tag API. Use the `has_tags` interface instead."}
# A queryable collection of tags.
tag_view<native><public> := interface<epic_internal>:
    # Determine if TagToCheck is present in this container, also checking against parent tags {"A.1"}.Has("A") will return True, {"A"}.Has("A.1") will return False If TagToCheck is not Valid it will always return False.
    Has<public>(TagToCheck:tag)<decides><reads>:void

    # Checks if this container contains ANY of the tags in the specified container, also checks against parent tags {"A.1"}.HasAny({"A","B"}) will return True, {"A"}.HasAny({"A.1","B"}) will return False If InTags is empty/invalid it will always return False.
    HasAny<public>(InTags:[]tag)<decides><reads>:void

    # Checks if this container contains ALL of the tags in the specified container, also checks against parent tags {"A.1","B.1"}.HasAll({"A","B"}) will return True, {"A","B"}.HasAll({"A.1","B.1"}) will return False If InTags is empty/invalid it will always return True, because there were no failed checks.
    HasAll<public>(InTags:[]tag)<decides><reads>:void
```

- `@deprecated {Message := "`tag_view` is part of the old tag API. Use the `has_tags` interface instead."}`: 非推奨

## 関数
| 関数 | 説明 |
| --- | --- |
| `Has` | 渡したタグが付いていれば成功する。 |
| `HasAny` | 配列のどれか1つでも付いていれば成功する。 |
| `HasAll` | 配列のすべてが付いていれば成功する。 |

## 関連
- [has_tags](../has_tags/README.md)
- [tag](../tag/README.md)
