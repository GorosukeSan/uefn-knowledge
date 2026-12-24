# cosmetic_loadout_component

> 要約: ベースとなるキャラクターの entity に付く。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Characters/Cosmetics`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Lives on the base character entity
cosmetic_loadout_component<native><public> := class<final_super><epic_internal>(component):
    @editable
    var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}

    # Put NewCosmetic in Category, replacing whatever occupied it.
    SetCosmetic<final><native><public>(Category:cosmetic_category, NewCosmetic:castable_concrete_subtype(cosmetic)):void

    # Applies the authored loadout through the same path a runtime change takes.
    OnAddedToScene<override>():void = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CosmeticLoadout` `@editable` | `var<private> CosmeticLoadout<native><public>:[cosmetic_category]castable_concrete_subtype(cosmetic) = external {}` |  |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [SetCosmetic](SetCosmetic.md) | NewCosmetic を Category に入れる。そこに入っていたものは置き換わる。 |
| [OnAddedToScene](OnAddedToScene.md) | エディタで設定した loadout を、実行中に変更するときと同じ経路で適用する。 |
