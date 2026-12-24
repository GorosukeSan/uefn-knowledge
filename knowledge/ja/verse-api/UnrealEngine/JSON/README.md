# JSON（モジュール直下の関数・値）
> 要約: JSONの文字列を読むためのモジュールです。`Parse`で読み込み、中身を[value](../value/README.md)として取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/JSON`

## 使いどころ
敵の強さやウェーブの表のように、数値が多くてエディタで1つずつ入れるのが大変な設定に向いています。表計算ソフトの表をJSONにして、`@editable`の文字列1つに貼り付ければ、まとめて差し替えられます。

数個の設定なら、普通の`@editable`の方が型も範囲も守られます。JSONは打ち間違えてもビルドが通るので、読む側で確かめる必要があります。

## 使い方
ウェーブの表を読んで、構造体の配列にします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/JSON }

wave_data := struct:
    Count:int = 0
    Interval:float = 1.0

# 読む文字列の例: {"waves":[{"count":5,"interval":1.5},{"count":8,"interval":1.0}]}
ReadWaves(Text:string)<transacts>:[]wave_data =
    if:
        Root := Parse[Text].AsObject[]
        Waves := Root["waves"].AsArray[]
    then:
        for:
            Wave : Waves
            Fields := Wave.AsObject[]
            Count := Fields["count"].AsInt[]
            Interval := Fields["interval"].AsFloat[]
        do:
            wave_data:
                Count := Count
                Interval := Interval
    else:
        array{}
```

上の例は、項目が1つでも欠けたウェーブを飛ばします。全体が読めなかったときは空の配列を返すので、呼ぶ側で「0件ならデフォルトの設定を使う」と書けます。

## 動きと注意点
`Parse`は、壊れたJSONでも空の文字列でも失敗します（v44.00）。どこが間違っているかは教えてくれないので、書き出す側のツールで先に検査しておくと楽です。

このモジュールにあるのは読む機能だけです。値をJSONの文字列に書き出す関数は、v44.10のdigestにはありません。

## 宣言
```verse
# Parse a JSON string returning a value with its contents
Parse<native><public>(JSONString:string)<transacts><decides>:value
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Parse` | 文字列をJSONとして読み、`value`を返す。読めなければ失敗する。 |

## 関連
- [value](../value/README.md)
- [データ駆動の設定](../../../uefn/02_SceneGraphDesign/DataDrivenSettings.md)
- [CSVからレベルへの反映](../../../uefn/05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)
