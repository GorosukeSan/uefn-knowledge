# tag_key
> 要約: `AddTag`で付けたタグ1個を指すキーです。その1個だけを外すときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation/Tags`

## 使いどころ
同じタグは、1つのentityにいくつでも付きます。「毒の沼」と「毒の矢」が両方とも毒のタグを付けているとき、沼から出ただけで矢の分まで消えると困ります。付けたときに返った`tag_key`を残しておけば、自分の付けた分だけを外せます。

## 使い方
入ると状態を付け、出ると自分の付けた分だけを外す仕組みです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

poisoned_tag := class(tag){}

poison_swamp := class:
    var Keys:[entity]tag_key = map{}

    OnEnter(Target:entity):void =
        if (not Keys[Target]):
            NewKey := Target.AddTag(poisoned_tag{})
            if (set Keys[Target] = NewKey) {}

    OnLeave(Target:entity):void =
        if (Key := Keys[Target]):
            # 別の処理がもう外していても、記録は消す
            if (Target.RemoveTag[Key]) {}

            var Rest:[entity]tag_key = map{}
            for (Other -> OtherKey : Keys, Other <> Target):
                if (set Rest[Other] = OtherKey) {}
            set Keys = Rest

    # 沼を消すときに呼ぶ。中に残っている人の分も外す
    Clear():void =
        for (Target -> Key : Keys):
            if (Target.RemoveTag[Key]) {}
        set Keys = map{}
```

## 動きと注意点
同じentityに同じタグを2回付けても、返る`tag_key`は別々です。どちらの`tag_key`かは`=`で比べられます。上の例のように、付けた相手をキーにした`map`で持つと、相手ごとに外せます。

付けた相手と違うentityに渡しても外せません。すでに外した`tag_key`でも`RemoveTag`は失敗します。タグの種類ごとにまとめて外したいときは、[has_tags](../has_tags/README.md)の別の関数を使います。

## 宣言
```verse
@import_as("/*.FVerseTagKey")
# A `tag_key` is the return value from adding a `tag` to a container implementing the `has_tags` interface, and is used to selectively remove such an instance from the same container.
tag_key<native><public> := struct<uht_comparable><internal>:
```

## 関連
- [has_tags](../has_tags/README.md)
- [tag](../tag/README.md)
