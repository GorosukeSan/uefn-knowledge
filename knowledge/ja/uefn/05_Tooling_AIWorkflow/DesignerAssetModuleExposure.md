# 別管理のフォルダのアセットを Verse から使う（module 宣言で公開、移動しない）

> 要約: Verse から参照したいアセットが別管理のフォルダにあり、`using` するとエラー 3593 になるとき、アセットを動かさずに Content 直下の module 宣言で公開する方法。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v42 まで）／公式ドキュメント（v43.00 以降。3593 が出るかは未検証）

## 問題 / 背景
- v42 まで: Verse 用フォルダ以外のアセットのモジュールは既定で internal で、`using` すると 3593（Invalid access of internal module）になる（片側だけ確認。[04_Gameplay_Platform/VerseFileNamingAndAssetModules](../04_Gameplay_Platform/VerseFileNamingAndAssetModules.md)、[01_VerseLanguage/NameResolutionAndModules](../01_VerseLanguage/NameResolutionAndModules.md) も同じ扱い）。
- v43.00 のリリースノートでは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされている（公式ドキュメント。[02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md) の 6 と同じ前提）。v43 以降で 3593 が出るかは未検証。
- 3593 が出たら、アセットを動かさずに module 宣言で公開する。宣言があっても、アセットが見える場合に害は出ない。
- 公開すると、別フォルダの同名アセットや自作の名前と衝突することがある。
- アセットを Verse 用フォルダへ移動・複製すると、レベル参照や元のフォルダ側の更新がずれる。

## 解決策
- まず BuildAll で、`using` / 修飾付きの参照だけで通るか確かめる。3593 が出るとき（または v42 以前のプロジェクトを保守するとき）だけ、Content 直下に専用の .verse ファイルを 1 つ作り、必要な階層だけ `<public>` の module を入れ子で宣言する。参照元をコメントで残す。

```verse
# 断片
# 参照元: 演出用 component（アイコン）
ExternalAssets<public> := module:
    UI<public> := module:
        Icons<public> := module {}
```
- module 名は Content 下の実フォルダ名と同じ綴り・階層にする（上の `ExternalAssets` / `UI` / `Icons` は例）。中身の無い入れ子 module 宣言だけでよい（一番内側は `module {}` と書く）。
- 同名アセットが別フォルダにある点に注意する（module パスで区別する）。
- Verse から使うアセットは Verse 用フォルダに集約し、この口は増やさない。
- 名前が衝突したら修飾子（module パス）を付ける。既存の `<public>` module 宣言が衝突の原因になっていないかも見る。
- 未検証（v43.00 以降）: v43.00 以降のビルドで、別管理のフォルダのアセットが宣言なしで参照できるか（3593 が出なくなったか）は確かめていない。アセットリダイレクタの Verse 反映（`Reflect UE Redirectors into Verse Manifest`）の挙動も未検証。

## アンチパターン
- 3593 を消すためにアセットを移動・複製する。
- 公開範囲を広げすぎてプロジェクト全体の名前空間を汚す。

## 関連
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
