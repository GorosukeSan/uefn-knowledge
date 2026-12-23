# @editable

> 要約: 数値や文字列をエディタの詳細パネルから調整したいときに使う`@editable`と、範囲や入力欄を指定する派生を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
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

ToolTipには文字列を直接書けず、書くとV3509になります。上のSpeedTipのように、[localizes](localizes.md)のmessageを用意してあげましょう。

## 属性の一覧
| 属性 | 値の型 | 主な項目 |
|---|---|---|
| `@editable` | 何でも | `ToolTip`、`Categories`（どちらも`message`） |
| `@editable_text_box` | 文字列 | `MultiLine`、`MaxLength` |
| `@editable_slider(t)` | 数値 | `MinValue`、`MaxValue`、`SliderDelta`、`SliderExponent` |
| `@editable_number(t)` | 数値 | `MinValue`、`MaxValue`、`SpinBoxDelta` |
| `@editable_vector_slider(t)` | ベクトル | `ShowPreserveRatio`、`ShowNormalize`、`SliderDelta` |
| `@editable_vector_number(t)` | ベクトル | `ShowPreserveRatio`、`ShowNormalize`、`SpinBoxDelta` |
| `@editable_container` | 配列など | `AllowReordering` |

型引数が必要な属性を型なしで書くと、V3547になります。

## 付けられる場所

付けられるのは、classやstructのフィールドと、モジュール直下の定数です。関数に付けるとV3596になり、ローカル変数には書けません。

`var`、`<private>`、option、map、tuple、`?entity`、`concrete_subtype`にも付けられます。これは型チェックで確かめたもので、エディタでの表示はUEFNではまだ確認していません。一方、`?any`のフィールドはV3604になります。

## 既定値とstruct

既定値の無い`@editable`は、v43系の型チェッカーではV3519になります。既定値を書きましょう。

structを編集できるようにしたい場合は、`struct<concrete>`にします。

## enumに値を足すときは末尾に

enumの`@editable`に値を追加するときは、末尾に足してください。並び順で保存されているとみられますが、これはまだ確認していません。

## 確認したこと
- 型チェックで確認: `var`やoptionなどのフィールドに`@editable`が付けられること（エディタでの表示は未検証）。
- 未検証: enumの`@editable`が並び順で保存されること。

## 関連
[concrete](concrete.md) ／ [open_closed](open_closed.md) ／ [localizes](localizes.md) ／ [@editableの設計](../uefn/02_SceneGraphDesign/EditableDesign.md)
