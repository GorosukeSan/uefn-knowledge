# fort_item_pickup_interactable_component

> 要約: エンティティに付けると、インタラクトしたときにエージェントのインベントリへ追加できるようになるコンポーネント。`basic_interactable_component` を継承する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Itemization`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4040}
# Place this component onto an entity to allow it to be added to an agent inventory on interaction. The owning entity should have an item_component and a mesh_component. This component expects the interacting agent to have a subentity with an inventory_component.
fort_item_pickup_interactable_component<native><public> := class(basic_interactable_component):
```

- `@available {MinUploadedAtFNVersion := 4040}`（v40.40 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [OnAddedToScene](OnAddedToScene.md) |  |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [CanInteract](CanInteract.md) |  |
| [EnableItemInteraction](EnableItemInteraction.md) |  |
| [DisableItemInteraction](DisableItemInteraction.md) |  |
| [OnInteractionSucceeded](OnInteractionSucceeded.md) |  |
| [GetInteractorInventory](GetInteractorInventory.md) |  |
