# hive_stash_device.HasLinkedSpawner

> 要約: スポナーが紐づけられていれば成功し、なければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the device currently has a linked spawner, fails otherwise.
HasLinkedSpawner<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# スポナーが紐づけられていれば成功し、なければ失敗する（`<decides>`）。
haslinkedspawner_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.HasLinkedSpawner[]):
            Print("HasLinkedSpawner が成功した")
        else:
            Print("HasLinkedSpawner が失敗した")
```
