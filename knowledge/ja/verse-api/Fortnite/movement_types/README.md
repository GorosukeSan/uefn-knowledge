# movement_types（モジュール）

> 要約: NPCの移動の種類を値で持っていた、古いモジュールです。非推奨なので、[movement_type](../movement_type/README.md)を使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/AI/movement_types`

## 置き換え方
`movement_types.Running`を`movement_type.Running`に替えます。名前の最後の`s`が無くなるだけで、渡し方は同じです。ダッシュ（`movement_type.Sprinting`）は、このモジュールにはありません。

## 動きと注意点
この2つの値は、これまでのコードを動かすために残っています。

## 値
| 名前 | 型 | 説明 |
| --- | --- | --- |
| `Walking` | `movement_type` | 歩く |
| `Running` | `movement_type` | 走る |

## 関連
- [movement_type](../movement_type/README.md)
