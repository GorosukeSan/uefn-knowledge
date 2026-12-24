# fort_ability_timeline_element_span

> 要約: 能力の「この間ずっと起きること」の土台になる型です。パーティクルや能力値の変化がこれを継承しています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
この型を直接使うことはありません。どの`…_span`にも、始まりと終わりの秒数があります。自分の処理を差し込むときは[fort_ability_span](../fort_ability_span/README.md)を継承します。

## 動きと注意点
パーティクルのspanで`EndTime := Inf`を試すと、続かずにすぐ終わりました。同じ能力に0.5秒のpointがあるときは、そこで終わりました（v44.10）。止めるまで続けたい場合は`100000.0`のような長い時間を入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_timeline_element_span<native><public> := class<concrete>((/Verse.org:)Timeline.timeline_element_span):
    @editable_number(float) {MinValue := option {0.000000}}
    var BeginTime<override>:float = external {}

    @editable_number(float) {MinValue := option {0.000000}}
    var EndTime<override>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BeginTime` | `float` | 始まる秒数。 |
| `EndTime` | `float` | 終わる秒数。`BeginTime`以上にします。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
