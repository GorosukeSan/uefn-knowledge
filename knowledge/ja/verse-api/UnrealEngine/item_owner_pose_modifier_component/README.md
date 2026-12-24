# item_owner_pose_modifier_component

> 要約: アイテムを持っている人の構え方を変えるcomponentの、土台になる型です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Itemization`

## 使いどころ
この型は自分で付けることも継承することもできません。実際に使うのは、Fortnite側の[fort_item_owner_pose_modifier_component](../../Fortnite/fort_item_owner_pose_modifier_component/README.md)です。松明、懐中電灯、地図などの構えはそちらで選びます。

## 宣言
```verse
# Item component setting owner pose data for this item.
item_owner_pose_modifier_component<native><public> := class<final_super><epic_internal>(component):
```
