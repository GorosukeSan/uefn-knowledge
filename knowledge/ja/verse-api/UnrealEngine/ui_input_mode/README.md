# ui_input_mode

> 要約: 画面に出したウィジェットが、プレイヤーの入力を受けるかどうかを選ぶ値です。[player_ui_slot](../player_ui_slot/README.md)の`InputMode`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

| 値 | 出している間 | 使う画面 |
| --- | --- | --- |
| `None` | キャラクターをふだんどおり動かせる。ボタンは押せない | 点数、残り時間、お知らせ |
| `All` | 入力をウィジェットが全部受ける。キャラクターは動かせない | メニュー、店、会話の選択肢 |

`All`の間は、`Jump`や`Crouch`のような操作のイベントも届きません。EキーやEscキーで画面を操作したい場合は、`MenuNavigationMapping`を有効にして`NextTab`や`Back`を受け取ります（[AddInputMapping](../../Verse/player_input/AddInputMapping.md)）。

出したあとに値だけを切り替える関数は、v44.10のdigestの`player_ui`にはありません。見せるだけの表示から操作できる画面へ変えたいときは、一度外して、違う設定で出し直します。

## 宣言
```verse
# `widget` input consumption mode.
ui_input_mode<native><public> := enum:
    # `widget` does not consume any input.
    None
    # `widget` consumes all inputs
    All
```

## 関連
- [player_ui_slot](../player_ui_slot/README.md)
- [メニュー表示中の入力](../../../uefn/03_UI_Presentation/MenuInputMapping.md)
