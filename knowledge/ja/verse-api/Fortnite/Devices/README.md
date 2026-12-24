# Devices（モジュール直下の関数・値）

> 要約: `/Fortnite.com/Devices`にある、どのデバイスにも属さない関数と値です。propを出す関数と、タグで探す関数があります。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
| やりたいこと | 使う物 |
| --- | --- |
| コードからpropを出す | [SpawnProp](SpawnProp.md) |
| 出すpropのフィールドに初期値を入れる | `DefaultCreativePropAsset`（[creative_prop_asset](../creative_prop_asset/README.md)） |
| Scene Graphのcomponentから、タグの付いたデバイスやpropを探す | [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) |
| 自分で書いたデバイスの中から探す | [creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md) |

## 動きと注意点
`GetCreativeObjectsWithTag`と`GetCreativeObjectsWithTags`は非推奨です。新しいコードでは`FindCreativeObjectsWithTag`を使います。

2つ目の関数は、「このタグが必要」「このタグは除く」をまとめて指定できました。置き換えるときは、見つけた物を`ContainsTag`で絞ります。

```verse
# 開けてよいタグが付き、鍵のタグが付いていない物だけ
for (Object : FindCreativeObjectsWithTag(gate_tag), not Object.ContainsTag[locked_tag]):
    OpenGate(Object)
```

## 宣言
```verse
@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing all creative objects which have been marked with the specified `Tag`.
GetCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:[]creative_object_interface

@deprecated {Message := "Use `FindCreativeObjectsWithTag` instead."}
# DEPRECATED - use `FindCreativeObjectsWithTag` instead.
# Returns an array containing creative objects which have tag(s) matching the specified `SearchCriteria`.
GetCreativeObjectsWithTags<native><public>(SearchCriteria:tag_search_criteria)<transacts>:[]creative_object_interface
```
