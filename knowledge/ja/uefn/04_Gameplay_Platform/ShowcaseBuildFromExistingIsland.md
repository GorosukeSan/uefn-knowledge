# 既存の島から別版を作る

> 要約: 公開中（または開発中）の島をもとに、お試し版・デモ版などの独立した別プロジェクト版を作るときの手順と、検証で落ちやすい箇所。
> 対象: UEFN v43.00 ／ 確かさ: 未検証

## 問題 / 背景
- 元の島とは独立して公開したいが、コードを大きく変えると元との差分管理が難しくなる。
- 別版を新しいエディタバージョンで開くと API パスの移行が必要になる。
- 元の島では問題にならなかった未使用のテスト用レベルが、セッション開始時の検証で落ちる。

## 解決策

### 1. コードは変えずに複製し、ID と Verse パスを新しく割り当てる
- 別プロジェクトとして複製し、プラグイン名（Verse のルートパス）をプロジェクト ID に変える。ローカライズのフォルダ名もそれに合わせて改名する。
- Verse のロジック変更はゼロにし、差分を API パスの移行だけに留められる（→ [ApiVersionMigration](ApiVersionMigration.md)）。元との diff が読みやすい。
- `.uplugin` に `"VerseAPI"` のバージョンと `UGCLocalizationTargetName` を設定する。`.uefnproject` の `requiredRedirectorStartingVersion` を新しい版に上げる。

### 2. 削るのは「使わないアセットフォルダ」と「空のフォルダ」だけ
- コードは残し、別版で使わないアセットフォルダと空ディレクトリを削除する。

### 3. 出す前に検証を通す
- 未使用のテスト用レベルを削除するか、壊れた参照のアクタを再保存して参照を null にする（→ [SessionValidationErrors](SessionValidationErrors.md)）。
- 改行コードが変わる（CRLF → LF）ことがあるので、元との diff は改行差を無視して取る。

## アンチパターン
- 別版のために元の島のコードを分岐させて直接書き換える。
- テストレベルを残したまま検証を走らせ、原因の分からない参照エラーで止まる。

## 関連
- [ApiVersionMigration](ApiVersionMigration.md)
- [SessionValidationErrors](SessionValidationErrors.md)
