# change_max_stack_size_result

> 要約: 最大スタックサイズ変更の結果を表すクラス。対象コンポーネント、変更前後の最大スタックサイズを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
change_max_stack_size_result<native><public> := class<epic_internal>:
    StackableComponent<native><public>:stackable_component

    PreviousMaxStackSize<native><public>:?int

    CurrentMaxStackSize<native><public>:?int
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StackableComponent` | `StackableComponent<native><public>:stackable_component` |  |
| `PreviousMaxStackSize` | `PreviousMaxStackSize<native><public>:?int` |  |
| `CurrentMaxStackSize` | `CurrentMaxStackSize<native><public>:?int` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 上限が無制限になったら知らせる
Watch(S:stackable_component):cancelable =
    S.ChangeMaxStackSizeEvent.Subscribe(OnChange)

OnChange(R:change_max_stack_size_result):void =
    if (not R.CurrentMaxStackSize?):
        Print("無制限になった")
```
