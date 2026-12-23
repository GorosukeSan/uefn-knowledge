# ai_description_attribute

> 要約: 説明文 `Description` を持つ、AI 向けの説明用アトリビュート（`attribute` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@attribscope_data
@customattribhandler
ai_description_attribute<public> := class<computes><internal>(attribute):
    Description<public>:string
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Description` | `Description<public>:string` |  |

## 注意点
- `<internal>` のためユーザーコードからは使えない。
