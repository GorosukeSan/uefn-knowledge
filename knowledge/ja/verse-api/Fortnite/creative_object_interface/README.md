# creative_object_interface

> 要約: 位置とタグを調べられる物を表すinterfaceです。タグでデバイスやpropを探すと、この型で返ってきます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
`FindCreativeObjectsWithTag`で見つけた物は、デバイスかpropかがまだ決まっていないので、この型で返ります。そのままできるのは、位置を読むことと、タグを調べることです。押す、隠すといったその型だけの操作をするには、`型名[見つけた物]`で変換します。

```verse
# タグの付いたバリアだけを開ける
for (Object : FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
    Gate.Disable()
```

変換できない物は`for`の条件で落ちるので、propが混ざっていても問題ありません。探し方のくわしい説明は[creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md)、型どうしの関係は[creative_object](../creative_object/README.md)にあります。

自分のクラスには付けられません（`<epic_internal>`）。

## 動きと注意点
- タグを調べる`ContainsTag`などは、[has_tags](../../Verse/has_tags/README.md)から来ています。v43.00以降にアップロードしたプロジェクトで使えます。
- タグの一覧を取る`GetTags`は非推奨です。`has_tags`の関数で調べます。

## 宣言
```verse
creative_object_interface<native><public> := interface<epic_internal>(positional, @available {MinUploadedAtFNVersion := 4300} has_tags):

@deprecated {Message := "Use the `has_tags` interface on the creative object instead of `GetTags`."}
# Returns a queryable `tag_view` which can be used to query the tags on `CreativeObject`.
(CreativeObject:creative_object_interface).GetTags<native><public>()<transacts>:tag_view
```
