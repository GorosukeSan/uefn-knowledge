# UI（モジュール直下の関数・値）

> 要約: Verse のモジュール `UI`。メニュー操作（`MenuNavigationMapping`：次/前のタブ・ページ、戻る）やインベントリ操作（`InventoryMenuMapping`：使う・調べる・並べ替え・捨てるなど）の入力マッピングを持つ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Input/UI`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `MenuNavigationMapping` | `MenuNavigationMapping<public>:input_mapping = external {}` | MenuNavigationMapping includes the following actions with default key bindings: * NextTab: E/Gamepad Right Shoulder * PreviousTab: Q/Gamepad Left Shoulder * Nex |
| `NextTab` | `NextTab<public>:input_action(logic) = external {}` |  |
| `PreviousTab` | `PreviousTab<public>:input_action(logic) = external {}` |  |
| `NextPage` | `NextPage<public>:input_action(logic) = external {}` |  |
| `PreviousPage` | `PreviousPage<public>:input_action(logic) = external {}` |  |
| `Back` | `Back<public>:input_action(logic) = external {}` |  |
| `InventoryMenuMapping` | `InventoryMenuMapping<public>:input_mapping = external {}` | InventoryMenuMapping includes the following actions with default key bindings: * Use: F/Gamepad Face Button Top * Inspect: I/Gamepad Face Button Left * Sort: V/ |
| `Use` | `Use<public>:input_action(logic) = external {}` |  |
| `Inspect` | `Inspect<public>:input_action(logic) = external {}` |  |
| `Sort` | `Sort<public>:input_action(logic) = external {}` |  |
| `Drop` | `Drop<public>:input_action(logic) = external {}` |  |
| `CraftingMenuMapping` | `CraftingMenuMapping<public>:input_mapping = external {}` | CraftingMenuMapping includes the following actions with default key bindings: * Craft: F/Gamepad Face Button Top * Inspect: I/Gamepad Face Button Left * Favorit |
| `Craft` | `Craft<public>:input_action(logic) = external {}` |  |
| `Favorite` | `Favorite<public>:input_action(logic) = external {}` |  |
| `Scrap` | `Scrap<public>:input_action(logic) = external {}` |  |
| `MapMenuMapping` | `MapMenuMapping<public>:input_mapping = external {}` | MapMenuMapping includes the following actions with default key bindings: * Track: F/Gamepad Face Button Top * PlaceMarker: P/Gamepad Face Button Left * Reset: R |
| `Track` | `Track<public>:input_action(logic) = external {}` |  |
| `Reset` | `Reset<public>:input_action(logic) = external {}` |  |
| `PlaceMarker` | `PlaceMarker<public>:input_action(logic) = external {}` |  |
| `ToggleView` | `ToggleView<public>:input_action(logic) = external {}` |  |
| `ZoomIn` | `ZoomIn<public>:input_action(logic) = external {}` |  |
| `ZoomOut` | `ZoomOut<public>:input_action(logic) = external {}` |  |
| `TouchMapping` | `TouchMapping<public>:input_mapping = external {}` |  |
| `PointerSelect` | `PointerSelect<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |
| `PointerZoom` | `PointerZoom<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |
| `PointerRotate` | `PointerRotate<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |

## 関数
