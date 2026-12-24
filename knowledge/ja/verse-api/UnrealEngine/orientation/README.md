# orientation

> 要約: [stack_box](../stack_box/README.md)の中身を、横（`Horizontal`、左から右）と縦（`Vertical`、上から下）のどちらに並べるかを選ぶ値です。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

アイコンと文字のように1行に収めるなら`Horizontal`、項目を積み重ねる一覧なら`Vertical`です。表のような形は、横に並べた行を縦の`stack_box`へ積んで作ります。

向きを変えると、`Distribution`で分ける残りの場所も、幅から高さへ変わります。逆の向きから並べる値は無いので、並べる順番を変えて対応します（[stack_box_slot](../stack_box_slot/README.md)）。

## 宣言
```verse
# Used by`widget` orientation modes.
orientation<native><public> := enum:
    # Orient `widget`s from left to right.
    Horizontal
    # Orient `widget`s from top to bottom.
    Vertical
```
