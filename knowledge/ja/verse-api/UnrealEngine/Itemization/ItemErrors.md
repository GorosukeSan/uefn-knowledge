# アイテム操作のエラー

> 要約: アイテムの追加・削除・装備・装備解除が断られたときに返る、4つのエラーの型。自分のルールで断るときにも使う。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
「3種類までしか持てない」「このアイテムは戦闘中に外せない」のような決まりを足すときに使います。標準のインベントリを作り直さなくても、問い合わせのイベントにエラーを1つ足すだけで断れます。

型は操作ごとに分かれています。どれも中身が空なので、理由を持たせたい場合は派生クラスを作ってフィールドを足します。

## 型と使う場所
| 型 | 返す関数 | 足す場所 |
| --- | --- | --- |
| `add_item_error` | `AddItem`・`AddItemDistribute`・`CanAddItem`・`CanAddItemDistribute` | [add_item_query_event](../add_item_query_event/README.md)の`AddError` |
| `remove_item_error` | `RemoveItem`・`CanRemoveItem` | [remove_item_query_event](../remove_item_query_event/README.md)の`AddError` |
| `equip_item_error` | `Equip`・`CanEquip` | [equip_item_query_event](../equip_item_query_event/README.md)の`AddError` |
| `unequip_item_error` | `Unequip`・`CanUnequip` | [unequip_item_query_event](../unequip_item_query_event/README.md)の`AddError` |

関数の戻り値では、エラーは配列で届きます。複数のルールが同時に断ることがあるためです。

## 使い方
追加を断る例です。インベントリのentityに付けておくと、追加の前に問い合わせが届きます。

```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 「重すぎて持てない」を表す、自分のエラー
too_heavy_error<public> := class<computes>(add_item_error):
    Limit<public>:int

# インベントリの entity に付ける。持てる種類の数を超える追加を断る
carry_limit_component<public> := class<final_super>(component):

    @editable
    MaxItems:int = 3

    OnReceive<override>(SceneEvent:scene_event):logic =
        if:
            Query := add_item_query_event[SceneEvent]
            Query.Inventory.GetItems().Length >= MaxItems
        then:
            Query.AddError(too_heavy_error{Limit := MaxItems})
        false
```
（型チェック済み・v44.10）

呼ぶ側は、`GetError[]`が成功したら断られたと分かります。

```verse
using { /UnrealEngine.com/Itemization }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 入れてみて、断られたら理由の数を表示する
TryGive(Bag:inventory_component, Item:entity):void =
    Result := Bag.AddItem(Item)
    if (Errors := Result.GetError[]):
        Print("断られました（理由 {Errors.Length} 件）")
```
（型チェック済み・v44.10）

先に`CanAddItem`などの`Can`が付く関数で聞いておけば、実際には動かさずに、入るかどうかだけを調べられます。

## 動きと注意点
v44.00で追加の問い合わせにエラーを足すと、`AddItem`も`CanAddItem`もエラーを返し、アイテムは入りませんでした。

このとき、アイテムのentityに付けたcomponentには、追加の問い合わせが届きませんでした。追加を断る処理は、インベントリの側に付けてください。

## 宣言
```verse
add_item_error<native><public> := class<computes>:

remove_item_error<native><public> := class<computes>:

equip_item_error<native><public> := class<computes>:

unequip_item_error<native><public> := class<computes>:
```

## 関連
- [inventory_component](../inventory_component/README.md)
- [item_component](../item_component/README.md)
