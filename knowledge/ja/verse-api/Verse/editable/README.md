# editable

> 要約: フィールドの値を、エディターの詳細パネルから変えられるようにする属性です。速さや参照先を、コードを直さず、置いた物ごとに決められます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使いどころ
同じデバイスやcomponentを何個も置いて、1つずつ違う設定で動かしたいときに付けます。コードに書いた値は初期値になり、詳細パネルで変えた値は、置いた物ごとに保存されます。

ほかの`editable_*`は、この属性の仲間です。値の種類と、使ってほしい入力欄で選びます。どれにも`ToolTip`と`Categories`を書けます。

| 値 | 属性 | 詳細パネルでの出方 |
| --- | --- | --- |
| 何でも | `@editable` | 型に合った標準の入力欄 |
| 数値。正確な数を入れたい | [`@editable_number(t)`](../editable_number/README.md) | 範囲と刻みの付いた数値欄 |
| 数値。動かしながら決めたい | [`@editable_slider(t)`](../editable_slider/README.md) | スライダー |
| 長い文章 | [`@editable_text_box`](../editable_text_box/README.md) | 複数行の入力欄 |
| 配列 | [`@editable_container`](../editable_container/README.md) | 要素を並べ替えられる一覧 |
| `vector3`など | [`@editable_vector_number(t)`](../editable_vector_number/README.md)、[`@editable_vector_slider(t)`](../editable_vector_slider/README.md) | 成分ごとの数値欄かスライダー |

デバイスや小道具の参照、`enum`、`logic`は、`@editable`だけで選べる形になります。

## 使い方
制限時間・つなぐ相手・メモを、置いた人が設定できるデバイスです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

GameCategory<localizes>:message = "ゲームの進行"
TimeLimitTip<localizes>:message = "制限時間（秒）。0なら終わらない"
GoalTip<localizes>:message = "時間が来たら動かす装置"

time_limit_device := class(creative_device):

    @editable_number(float):
        ToolTip := TimeLimitTip
        Categories := array{GameCategory}
        MinValue := option{0.0}
        MaxValue := option{3600.0}
    TimeLimitSeconds:float = 180.0

    @editable:
        ToolTip := GoalTip
        Categories := array{GameCategory}
    FinishDevice:end_game_device = end_game_device{}

    # 置いた人のためのメモ
    @editable_text_box:
        MultiLine := true
        MaxLength := 200
    Note:string = ""

    OnBegin<override>()<suspends>:void =
        if (TimeLimitSeconds > 0.0):
            Sleep(TimeLimitSeconds)
            Players := GetPlayspace().GetPlayers()
            if (Player := Players[0]):
                FinishDevice.Activate(Player)
```

`ToolTip`は、項目名にマウスを重ねると出る説明です。`Categories`は、項目をまとめる見出しです。

どちらも型は`message`です。文字列を直接書くとエラー3509になるので、`<localizes>`を付けた定数を先に用意して渡します。

ツールチップに書いておくと助かるのは、単位、0にしたときの意味、ほかの設定との関係です。名前から分かることは、書かなくても伝わります。

## 動きと注意点
- 付けられるのは、クラスや構造体のフィールドと、モジュール直下の定数です。関数に付けるとエラー3596になります。
- コードの初期値をあとで変えても、すでに置いてある物の値は変わりません。
- フィールドの名前や型を変えると、エディターで設定した値は引き継がれません。先に値を控えておき、入れ直します。
- `enum`に値を足すときは末尾に足します。途中に足すと、置いてある物の設定が別の値へずれました（v43.10）。
- 自分で作った構造体を並べて編集したいなら、`struct<concrete>`にして、中のフィールドにも`@editable`を付けます。
- 参照先が未設定でも動かしたい項目だけ、`?texture`のような`option`にします。必ず設定してほしい項目まで`option`にすると、設定し忘れに気づきにくくなります。componentでは、`Icon:texture`のように初期値を書かないフィールドにすると、設定するまでセッションを始められません。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable<public> := class<computes>(attribute):
    # The tooltip displayed in the editor.
    ToolTip<public>:message = external {}

    # The categories displayed in the editor.
    Categories<public>:[]message = external {}
```

## 関連
- [@editableの設計](../../../uefn/02_SceneGraphDesign/EditableDesign.md)
- [言語としての@editable](../../../verse-language/editable.md)
- [learn: エディターから設定する](https://learn.gorosuke.net/verse-docs/attribute/editable/)
