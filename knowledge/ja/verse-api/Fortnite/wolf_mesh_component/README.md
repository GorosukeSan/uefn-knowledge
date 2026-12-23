# wolf_mesh_component

> 要約: `mesh_component` を継承する `wolf_mesh_component`。実験的（`@experimental`）なクラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
wolf_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Wolf<public>:material = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Wolf` `@editable` | `var Wolf<public>:material = external {}` |  |

## 注意点
- `<epic_internal>` のためユーザーコードからは使えない。実験的機能。
