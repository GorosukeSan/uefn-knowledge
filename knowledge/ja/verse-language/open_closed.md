# enum<open> / enum<closed>

> 要約: 公開した後にenumの値を増やしたくなる前に知っておきたい、`<open>`と`<closed>`の違いを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
dir := enum:
    North
    South
kind := enum<open>:
    Sword
    Bow
state := enum<closed>:
    Idle
```

公開後にenumの値が増える（`<open>`）のか、増えない（`<closed>`、何も書かないとこちら）のかを決める指定子です。`case`で全部の値を扱えているかの判定と、公開後に変えられる内容に影響します。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

direction := enum:
    North
    South

weapon := enum<open>:
    Sword
    Bow

Label(Value:direction)<computes>:string =
    case (Value):
        direction.North => "N"
        direction.South => "S"

Describe(Value:weapon)<computes>:string =
    case (Value):
        weapon.Sword => "sword"
        weapon.Bow => "bow"
        _ => "unknown"
```

方角はこれ以上増えないのでclosed、武器の種類は増えそうなのでopenにしています。敵の種類のように増える分類はopen、方角のように増えないものはclosedにしましょう。

closedのLabelは全部の値を書けば通りますが、openのDescribeには`_ =>`が必要です。

## 公開後に変えられること

closedは、値の追加、削除、並べ替え、改名、open化ができません。増えるかもしれないのにclosedで公開してしまうと、後で変えられないので気をつけてください。

openは追加と並べ替えができて、削除と改名はできません。persistableのenumも、`<open>`なら値を足せます。

`@editable`のenumは並び順で保存されるとみられるので、値は末尾にだけ足してください。これはまだ確認していません。

## caseの書き方と結果
| 書いたもの | 結果 |
|---|---|
| closedの`case`で全部の値を書く | 通ります |
| closedの`case`で値が足りず`_ =>`が無い | V3512 |
| closedで全部の値と`_ =>` | 通りますが警告V2302（届きません） |
| openの`case`で`_ =>`無し | V3512 |
| openの`case`に`_ =>` | 通ります |
| openの`case`を`<decides>`の関数に書く | `_ =>`無しで通ります（失敗になります） |

## 付けられる場所
| 指定子 | 付けられる場所 |
|---|---|
| `<open>` | enum |
| `<closed>` | enum。class・structはV3596 |

`<open><closed>`はV3604、`<open><open>`はV3681になります。

## 確認したこと
- 未検証: `@editable`のenumが並び順で保存されること。

## 関連
- [case](case.md) / [enum](enum.md) / [persistable](persistable.md)
- [公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
