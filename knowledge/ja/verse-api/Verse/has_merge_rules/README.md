# has_merge_rules

> 要約: アイテムどうしをまとめる条件を、自分で足すためのinterfaceです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
名前を付けた剣や、耐久値の違う道具のように、同じプレハブでも混ざると困る物に使います。アイテムに付けるcomponentに実装すると、まとめる前に尋ねられます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 品質が同じ物どうしだけまとめる
quality_component := class<final_super>(component, has_merge_rules):

    @editable
    Quality:int = 1

    AllowMergeInto<override>(TargetEntity:entity)<decides><reads>:void =
        Other := TargetEntity.GetComponent[quality_component]
        Other.Quality = Quality

    OnMergeInto<override>(TargetEntity:entity, MergeAmount:int)<transacts>:void = {}
```

[basic_stackable_component](../basic_stackable_component/README.md)と同じentityに付けます。`AllowMergeInto`が失敗すると、`CanMergeInto`も失敗しました。まとまったときの`OnMergeInto`には、移った数が届きます（v44.00）。

`AllowMergeInto`は調べるだけの場面でも呼ばれるので、値を変える処理は`OnMergeInto`に書きます。

## 宣言
```verse
# Merge Rules Interface. Implemented by components that want to participate in entity mergeability checks.
has_merge_rules<public> := interface<unique>:
    AllowMergeInto<public>(TargetEntity:entity)<decides><reads>:void = external {}

    OnMergeInto<public>(TargetEntity:entity, MergeAmount:int)<transacts>:void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AllowMergeInto` | まとめてよければ成功させます。 |
| `OnMergeInto` | まとまったときに、移った数と一緒に呼ばれます。 |
