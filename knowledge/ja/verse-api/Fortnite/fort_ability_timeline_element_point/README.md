# fort_ability_timeline_element_point

> 要約: 能力の「この瞬間に起きること」の土台になる型です。ダメージや回復などの要素がこれを継承しています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 使いどころ
この型を直接使うことはありません。どの`…_point`にも`Time`（能力が始まってからの秒数）があることだけ覚えておけば足ります。自分の処理を差し込むときは[fort_ability_point](../fort_ability_point/README.md)を継承します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_timeline_element_point<native><public> := class<concrete>((/Verse.org:)Timeline.timeline_element_point):
    var Time<override>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}`（v42.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Time` | `float` | 能力が始まってから何秒後に起きるか。 |

## 関連
- [fort_template_ability](../fort_template_ability/README.md)
