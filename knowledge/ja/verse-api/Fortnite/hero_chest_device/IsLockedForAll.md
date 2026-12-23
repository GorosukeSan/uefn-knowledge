# hero_chest_device.IsLockedForAll

> 要約: チェストの既定のロック状態がロックなら成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Succeeds if the chest's default locked state is Locked.
# * The default locked state is initialized by the *Start Locked* user option and is overridden by *LockForAll* and *UnlockForAll*.
IsLockedForAll<public>()<transacts><decides>:void = external {}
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

# チェストの既定のロック状態がロックなら成功する（`<decides>`）。
islockedforall_example := class(creative_device):
    @editable
    Target:hero_chest_device = hero_chest_device{}

    OnBegin<override>()<suspends>:void =
        if (Target.IsLockedForAll[]):
            Print("IsLockedForAll が成功した")
        else:
            Print("IsLockedForAll が失敗した")
```
