# change_max_stack_size_result

> 要約: スタックの上限が変わったことを伝える結果です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
`stackable_component`の`ChangeMaxStackSizeEvent`で届きます。「3 / 10」のように上限も出している画面で使います。どちらも`?int`で、`false`は「上限なし」の意味です。0と間違えないように、`if (Max := Result.CurrentMaxStackSize?)`で分けて表示します。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StackableComponent` | `stackable_component` | 上限が変わったcomponent。 |
| `PreviousMaxStackSize` | `?int` | 前の上限。`false`は上限なし。 |
| `CurrentMaxStackSize` | `?int` | 今の上限。`false`は上限なし。 |

## 関連
- [stackable_component](../stackable_component/README.md)
