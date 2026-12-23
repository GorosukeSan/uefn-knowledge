# touch_emitter_component

> 要約: Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
touch_emitter_component<public> := class<final_super>(component):
    # The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
    GetRepresentedEntity<public>()<transacts>:entity_handle = external {}

    OnRemovingFromScene<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetRepresentedEntity](GetRepresentedEntity.md) | The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attributio |
| [OnRemovingFromScene](OnRemovingFromScene.md) |  |

## 宣言
```verse
# /Verse.org/Perception
@available {MinUploadedAtFNVersion := 4300}
@experimental
# Marks an entity as something that can be touched. Placement matters: collisions look upward through the scene graph from the colliding
# entity to find the nearest ancestor bearing a touch_emitter_component; a collision with no touch_emitter anywhere in the ancestry fires no event.
touch_emitter_component<public> := class<final_super>(component):
    # The entity this emitter attributes perceptions to. Defaults to the emitter's own entity; override for dynamic attribution.
    GetRepresentedEntity<public>()<transacts>:entity = external {}
    OnRemovingFromScene<override>():void = external {}
```

## 関数
| 関数 | 内容 |
|---|---|
| [GetRepresentedEntity](GetRepresentedEntity.md) | 検知をどの entity のものとして扱うか |

## 置き場所
- 衝突したのが子の mesh でも、親に emitter があれば親の emitter が使われる。1 つの emitter で子孫の mesh 全部をまとめられる。
- `class<final_super>` だが Verse で派生を作れ、`GetRepresentedEntity<override>` で別の entity を返せる（確認済み（v43.12 実機）、コンパイルで確認）。`touch_detector_component` も派生を作れる。

## 実機での挙動（v43.12）
- キャラクターの entity（`fort_character.GetEntity[]`）に `AddComponents` で付けられ、`IsInScene[]` は成功した。そのキャラクターで touch イベントは出なかった。

## 関連
- [touch_detector_component](../touch_detector_component/README.md) / [touch_detection_event](../touch_detection_event/README.md)
