# party_member_info

> 要約: パーティメンバーごとの情報を表すクラス（`member_info_interface` を継承）。将来のバージョンでフィールドが追加される可能性がある。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Social`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4210}
# Per-member info for party members. Can be extended with additional fields in future versions.
party_member_info<native><public> := class<epic_internal>(member_info_interface):
```

- `@available {MinUploadedAtFNVersion := 4210}`（v42.10 以降にアップロードしたプロジェクトで使える）

## 注意点
- `<epic_internal>` のためユーザーコードからは直接使えない。
