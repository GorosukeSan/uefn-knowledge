# @editable

> 要約: 数値や文字列をエディタの詳細パネルから調整したいときに使う`@editable`と、範囲や入力欄を指定する派生を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
@editable
Speed:float = 100.0

@editable_number(int):
    MinValue := option{0}
    MaxValue := option{10}
Limit:int = 5
```

`@editable`を付けたフィールドは、エディタの詳細パネルから設定できるようになります。`@editable_slider`などの派生を使うと、範囲や入力欄の形も指定できます。

属性はフィールドと同じ行に詰めず、上の行に書きます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

SpeedTip<localizes>:message = "Units per second"

editable_demo_device := class(creative_device):
    @editable { ToolTip := SpeedTip }
    Speed:float = 100.0

    @editable_number(int):
        MinValue := option{0}
        MaxValue := option{10}
    Lives:int = 3

    @editable_text_box:
        MultiLine := true
        MaxLength := 200
    Note:string = ""

    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{1.0}
    Volume:float = 0.5
```

説明文（ToolTip）、整数の範囲指定、複数行のテキスト欄、スライダーを並べた仕掛けです。敵の速度やライフを、コードを直さずに置いた場所ごとに変えたいときに便利です。

ToolTipには文字列を直接書けず、書くとV3509になります。上のSpeedTipのように、[localizes](localizes.md)のmessageを用意してあげましょう。messageは、classの外（モジュール直下）に書きます。同じclassの中に書いたmessageは、属性からは見えません（V3506）。

## 属性の一覧
| 属性 | 値の型 | 主な項目 |
|---|---|---|
| `@editable` | 下の「使える型」 | `ToolTip`、`Categories`（どちらも`message`） |
| `@editable_text_box` | 文字列 | `MultiLine`、`MaxLength` |
| `@editable_slider(t)` | 数値 | `MinValue`、`MaxValue`、`SliderDelta`、`SliderExponent` |
| `@editable_number(t)` | 数値 | `MinValue`、`MaxValue`、`SpinBoxDelta` |
| `@editable_vector_slider(t)` | ベクトル | `MinComponentValue`、`MaxComponentValue`、`ShowPreserveRatio`、`ShowNormalize`、`SliderDelta` |
| `@editable_vector_number(t)` | ベクトル | `MinComponentValue`、`MaxComponentValue`、`ShowPreserveRatio`、`ShowNormalize`、`SpinBoxDelta` |
| `@editable_container` | 配列など | `AllowReordering` |

名前に`(t)`が付いている属性は、上の例の`@editable_number(int):`のように、型と中身の両方を書きます。`@editable_number(int)`だけで中身が無いと、V3553になります。範囲などを決めない場合は、`@editable`で大丈夫です。

型を省くと、`@editable_number`だけならV3547、`@editable_number:`と中身を続けた場合はV3605になります。

`t`とフィールドの型が違っていてもエラーにはなりません。`int`のフィールドなら`t`も`int`にと、自分でそろえてください。

## 付けられる場所

付けるのは、classやstruct、interfaceのフィールドです。`var`や`<private>`のフィールドにも付けられます。関数に付けるとV3596になります。

モジュール直下の定数や、関数の中のローカル変数に付けても、型チェックは通ります。ただ、置いた仕掛けやentityの値ではないので、詳細パネルで変えたい値はフィールドにしてください。

## 使える型
| フィールドの型 | 可否 |
|---|---|
| `logic`、`int`、`float`、`string`、`message`、enum | 付けられます |
| 範囲を絞った`type{X:int where 0 <= X}` | 付けられます |
| class、interface、`?agent`、`?entity`、`?mesh_component`、`button_device`など | 付けられます |
| `struct<concrete>` | 付けられます |
| `<concrete>`の無いstruct | V3604 |
| `[]t`、`?t`、`[k]t`、`tuple(...)` | 中の型が使えるものなら付けられます |
| `subtype(c)`、`concrete_subtype(c)`、`castable_concrete_subtype(c)` | cがclassかinterfaceなら付けられます（`subtype(int)`はV3604） |
| `castable_subtype(c)`、`?castable_subtype(c)` | V3604 |
| `char`、`any`、`type`、関数の型`type{_():void}` | V3604 |
| パラメトリックなclassの中の`Value:t` | V3604 |

`[]any`や`?any`のように、使えない型を配列やoptionに入れても、V3604は変わりません。

structやclassの中の項目を詳細パネルで編集するには、その中のフィールドにも`@editable`を付けます。structの中のstructに`@editable`を付ける場合は、中のstructにも`<concrete>`が必要です（無いとV3604）。

## デフォルト値が要るとき
デフォルト値が必要かどうかは、フィールドを書くclassで決まります。

| 書く場所 | デフォルト値 |
|---|---|
| `<concrete>`の付いたclass、struct | 必要です（無いとV3519） |
| `<concrete>`の付いたclassを継承したclass | 必要です（無いとV3519） |
| `creative_device`を継承した仕掛け | 必要です（`creative_device`が`<concrete>`なので） |
| `component`を継承したclass | 省けます |
| `<concrete>`の無い普通のclass | 省けます |

`<concrete>`は「何も渡さなくても作れる」ことを表す指定子なので、値の決まっていないフィールドは置けません。この決まりは`@editable`の有無とは関係なく、上の3行のclassのフィールド全部にあてはまります。

componentなら、`Icon:texture`のようにデフォルト値なしで書いて、「必ず設定してほしい値」を表せます。仮のアセットをコードに書く必要もありません。

デフォルト値を省いたフィールドの型が自分のclass（またはその配列やoption）の場合は、そのclassの中身も見られます。中に、デフォルト値も`@editable`も無いフィールドがあるとV3600です。

```verse
# NG: V3600。wave_dataのCountに、デフォルト値も@editableも無い
wave_data := class:
    Count:int

wave_component := class<final_super>(component):
    @editable
    Wave:wave_data
```

Countに`@editable`を付けるか、デフォルト値を書けば通ります。

`mesh_component`や自分で作ったcomponentを型にして省いた場合も、V3600になることがあります。どのcomponentも、デフォルト値の無い`Entity`を持っているからです。`Mesh:?mesh_component = false`や`Meshes:[]mesh_component = array{}`のように、デフォルト値を書いてください。

開発中のUE6のコンパイラでは、`<concrete>`のclassを継承した側はデフォルト値を省けるようになり、上のV3600も出ません。`castable_subtype(c)`や、`<concrete>`の無いstructにも`@editable`を付けられます。

## ほかのフィールドやoverrideとの関係
| 書いたもの | 結果 |
|---|---|
| ほかのフィールドのデフォルト値で読む`Total:int = Count + 1` | V3502（`<final>`を付けても同じ） |
| 子classで同じ型のまま、デフォルト値を変える`Count<override>:int = 5` | 通ります |
| 子classで、型を子の型に狭める | V3604 |
| `@editable_number`のMinValueとMaxValueの外の値を、デフォルト値にする | 通ります（範囲は確かめられません） |

`@editable`の値はエディタで変わるので、デフォルト値の計算には使えません。`OnBegin`や`OnSimulate`の中で計算してください。

## enumに値を足すときは末尾に

enumの`@editable`に値を追加するときは、末尾に足してください。v43.10のエディタで途中に値を足すと、レベルに置いたcomponentの値が、別の値にずれました。

## 関連
[concrete](concrete.md) ／ [open_closed](open_closed.md) ／ [localizes](localizes.md) ／ [@editableの設計](../uefn/02_SceneGraphDesign/EditableDesign.md)
