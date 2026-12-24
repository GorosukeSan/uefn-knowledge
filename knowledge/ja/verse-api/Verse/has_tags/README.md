# has_tags

> 要約: [tag](../tag/README.md)を付ける・外す・調べる関数をまとめたinterfaceです。`entity`・`creative_device`・`player`などが持っているので、同じ書き方で使えます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

## 使いどころ
「一定時間だけ無敵の目印を付ける」「鍵の目印を持つ人だけ通す」のように、実行中に状態を付け外しするときに使います。

`has_tags`型の引数にしておくと、entityでもデバイスでもプレイヤーでも受け取れる関数になります。

## 使い方
触れた人に、数秒だけ無敵の目印を付けるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

invincible_tag<public> := class(tag){}

invincible_pad_device := class(creative_device):

    @editable
    Pad:trigger_device = trigger_device{}

    @editable
    Seconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Pad.TriggeredEvent.Subscribe(OnTouched)

    OnTouched(MaybeAgent:?agent):void =
        if (Player := player[MaybeAgent?]):
            spawn{MarkForSeconds(Player)}

    MarkForSeconds(Player:player)<suspends>:void =
        Key := Player.AddTag(invincible_tag{})
        defer:
            if (Player.RemoveTag[Key]) {}
        Sleep(Seconds)

    # ダメージを決める処理から呼ぶ
    IsInvincible<public>(Player:player)<transacts><decides>:void =
        Player.ContainsTag[invincible_tag]
```

`AddTag`が返す`tag_key`は、今付けた1個を指す札です。`RemoveTag[Key]`でその1個だけを外せるので、別の処理が同じ目印を付けていても巻き込みません。上の例でも、2回続けて触れると目印は2個になり、最後の1個が外れるまで無敵が続きます。

## 外し方の選び方
| 書き方 | 外れる物 |
| --- | --- |
| `RemoveTag[Key]` | `AddTag`で付けたその1個 |
| `RemoveAllTags[door_tag]` | `door_tag`と、その子の目印を全部 |
| `RemoveAllTagsExcept[door_tag]` | `door_tag`とその子を残して、ほかを全部 |

自分が付けた物を片付けるなら`RemoveTag`です。`RemoveAllTags`は、ほかの処理が付けた分まで消える点に注意してください。

どれも、外す物が1つも無ければ失敗します。失敗しても困らないなら`if (X.RemoveTag[Key]) {}`と書きます。

## 動きと注意点
- `ContainsTag[]`に親の型を渡すと、子の目印だけが付いていても成功します。逆は失敗します。
- 空の配列を渡すと、`ContainsAllTags[]`は成功し、`ContainsAnyTag[]`は失敗します。配列を実行中に組み立てるときは、空の場合の扱いを決めておいてください。
- `RemoveAllTagsExcept[array{}]`は「残す物が無い」という意味になり、全部外れます。
- `tag_key`は、付けた相手にだけ使えます。別のentityに渡すと失敗します（v44.00）。
- プレイヤーの`player`とキャラクターの`entity`は別の物です。目印も別々に持ち、リスポーンすると、キャラクターの側に付けた目印は残りません（[プレイヤーのentity](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

## 宣言
```verse
# An interface representing a mutable collection of tags.
has_tags<native><public> := interface<epic_internal>:
    # Adds a `tag` instance to this container. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<native_callable><public>(Tag:tag)<transacts>:tag_key

    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<native_callable><public>(Key:tag_key)<transacts><decides>:void

    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<native_callable><public>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    # Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
    ContainsTag<native_callable><public>(tag_type:castable_subtype(tag))<decides><reads>:void

    # Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    # Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<native_callable><public>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddTag` | 目印を1つ付けて、その1個を指す`tag_key`を返す。 |
| `RemoveTag` | `tag_key`の指す1個を外す。無ければ失敗する。 |
| `RemoveAllTags` | 指定した型の目印を全部外す。1つも無ければ失敗する。 |
| `RemoveAllTagsExcept` | 指定した型（配列で複数も可）以外を全部外す。外す物が無ければ失敗する。 |
| `ContainsTag` | 指定した型の目印があれば成功する。 |
| `ContainsAllTags` | 指定した型の目印が全部そろっていれば成功する。 |
| `ContainsAnyTag` | 指定した型の目印が1つでもあれば成功する。 |

## 関連
- [tag（目印の作り方と探し方）](../tag/README.md)
- [タグでプレイヤーの状態を持つ](../../../uefn/02_SceneGraphDesign/PlayerStateTags.md)
