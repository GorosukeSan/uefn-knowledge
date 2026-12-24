# creative_device_base

> 要約: ボタンやトリガーなどのデバイスと、自分で書く[creative_device](../creative_device/README.md)に共通する親のクラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
直接は作れず、継承もできません（`<epic_internal>`）。自分のデバイスを書くときは`creative_device`を継承します。

この型だけの関数は、タグで探す`FindCreativeObjectsWithTag`です。どのデバイスからでも呼べるので、`creative_device`の中では`Self`から探せます。デバイスを渡して探すのは、デバイスではないクラスに検索をまかせるときです。

```verse
# デバイスを持っているクラスから探す
for (Object : OwnerDevice.FindCreativeObjectsWithTag(event_gate_tag), Gate := barrier_device[Object]):
    Gate.Disable()
```

`button_device{}`のようにコードで作っただけのデバイスから呼ぶと、何も見つかりません。レベルに置いた物から呼びます。くわしい使い方は[creative_device.FindCreativeObjectsWithTag](../creative_device/FindCreativeObjectsWithTag.md)にあります。

タグの値（`event_gate_tag{}`）を渡す形は非推奨です。型の方を渡します。

## 宣言
```verse
# Base class for creative_device.
creative_device_base<native><public> := class<abstract><epic_internal>(creative_object):

# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface) = external {}

@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on a default constructed object.
(InCreativeDevice:creative_device_base).FindCreativeObjectsWithTag<public>(Tag:tag)<transacts>:generator(creative_object_interface) = external {}
```
