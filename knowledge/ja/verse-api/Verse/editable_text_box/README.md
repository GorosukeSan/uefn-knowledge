# editable_text_box

> 要約: 文字列の項目を、複数行で書ける入力欄にする属性です。会話文や説明文、置いた人へのメモに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Simulation`

## 使い方
`MultiLine`を`true`にすると改行を入れられ、`MaxLength`で文字数の上限を決められます。1行で足りる名前なら、`@editable`だけで十分です。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

script_lines_component<public> := class<final_super>(component):

    # 1行に1つのせりふを書く
    @editable_text_box:
        MultiLine := true
        MaxLength := 500
    Script:string = ""

    GetLines<public>()<transacts>:[]string =
        var Lines:[]string = array{}
        var Current:string = ""
        for (Character : Script):
            if (Character = '\n'):
                set Lines += array{Current}
                set Current = ""
            else:
                set Current += array{Character}
        Lines + array{Current}
```

1文字ずつ見れば改行で行に分けられるので、短い台本を1つの項目にまとめられます。

プレイヤーに見せる文章は、`string`ではなく`message`で持つと、翻訳の対象になります。

## 宣言
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_text_box<public> := class<final><computes>(editable):
    # True if the editor text box should support multiple lines.
    MultiLine<public>:logic = external {}

    # The maximum length of the text.
    MaxLength<public>:int = external {}
```

## 関連
- [editable（属性の選び方）](../editable/README.md)
- [learn: 文字列を設定する](https://learn.gorosuke.net/verse-docs/attribute/editable-text/)
