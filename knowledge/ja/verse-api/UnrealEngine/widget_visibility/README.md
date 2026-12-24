# widget_visibility
> 要約: 部品を見せるか、場所だけ残して隠すか、場所ごと詰めて隠すかを選ぶ値です。`widget.SetVisibility`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 値の選び方
| 値 | 見えるか | 場所 | 合う場面 |
| --- | --- | --- | --- |
| `Visible` | 見える | 取る | ふだんの表示。何も設定しないときの値 |
| `Hidden` | 見えない | 取ったまま | 「コインが足りない」のような、出たり消えたりする一言 |
| `Collapsed` | 見えない | 詰める | 一覧から使わない行を無くすとき |

`stack_box`の中で比べると違いがよく分かります。`Collapsed`にすると下の行が上がってくるので、隠すたびにボタンの位置がずれて困る場所では`Hidden`にします。

親を隠すと中の部品も見えなくなりますが、子の`GetVisibility()`は子自身の値を返します。`Visible`が返っても、画面に見えているとは限りません（[widget](../widget/README.md)）。

## 宣言
```verse
# Used by `widget.SetVisibility` determine how a `widget` is shown in the user interface.
widget_visibility<native><public> := enum:
    # The `widget` is visible and occupies layout space.
    Visible
    # The `widget` is invisible and does not occupy layout space.
    Collapsed
    # The `widget` is invisible and occupies layout space.
    Hidden
```
