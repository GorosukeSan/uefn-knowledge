# change_stack_size_result

> 要約: スタックサイズ変更の結果を表すクラス。対象コンポーネント、変更前後のスタックサイズを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
change_stack_size_result<native><public> := class<epic_internal>:
    StackableComponent<native><public>:stackable_component

    PreviousStackSize<native><public>:int

    CurrentStackSize<native><public>:int
```

- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `StackableComponent` | `StackableComponent<native><public>:stackable_component` |  |
| `PreviousStackSize` | `PreviousStackSize<native><public>:int` |  |
| `CurrentStackSize` | `CurrentStackSize<native><public>:int` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 個数が減ったときだけ知らせる
Watch(S:stackable_component):cancelable =
    S.ChangeStackSizeEvent.Subscribe(OnChange)

OnChange(R:change_stack_size_result):void =
    if (R.CurrentStackSize < R.PreviousStackSize):
        Print("減った: {R.PreviousStackSize} -> {R.CurrentStackSize}")
```
