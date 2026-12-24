# change_stack_size_result

> 要約: スタックの数が、いくつからいくつに変わったかを伝える結果です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`stackable_component`の`ChangeStackSizeEvent`で届きます。残り数の表示を更新したり、増えたときだけ「+3」と出したりできます。

```verse
OnChanged(Result:change_stack_size_result):void =
    Difference := Result.CurrentStackSize - Result.PreviousStackSize
    if (Difference > 0):
        Print("+{Difference}")
```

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StackableComponent` | `stackable_component` | 数が変わったcomponent。 |
| `PreviousStackSize` | `int` | 変わる前の数。 |
| `CurrentStackSize` | `int` | 変わった後の数。 |

## 関連
- [stackable_component](../stackable_component/README.md)
