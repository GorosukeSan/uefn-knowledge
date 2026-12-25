# 別管理のフォルダのアセットを Verse から使う（module 宣言で公開、移動しない）

> 要約: 別管理のフォルダのアセットをVerseで`using`したらエラー3593になった、というときに、アセットを動かさずに使えるようにする方法です。
> 対象: UEFN v43.00

## はじめに

v42まで、Verse用フォルダ以外にあるアセットのモジュールは、デフォルトでinternalでした。そのため`using`すると、3593（Invalid access of internal module）になります（[04_Gameplay_Platform/VerseFileNamingAndAssetModules](../04_Gameplay_Platform/VerseFileNamingAndAssetModules.md)、[01_VerseLanguage/NameResolutionAndModules](../01_VerseLanguage/NameResolutionAndModules.md)も同じ扱いです）。

v43.00のリリースノートでは、Verseに反映されたアセットを持つモジュールはプロジェクト全体から見えるとされています（[02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)の6と同じ前提）。もし3593が出た場合は、次の方法で公開しましょう。

## module宣言で公開する

まずはBuildAllで、`using`やモジュール名を前に付けた参照だけで通るか確かめます。3593が出るときや、v42以前のプロジェクトを保守するときだけ、専用の.verseファイルを1つ作ります。

```verse
# 参照元: 演出用 component（アイコン）
ExternalAssets<public> := module:
    UI<public> := module:
        Icons<public> := module {}
```

Content直下のファイルで、必要な階層だけ`<public>`のmoduleを入れ子で宣言しています。一番内側は`module {}`と書けばよく、中身はいりません。どこから参照しているかは、コメントで残しておきます。

module名は、Content下の実フォルダ名と同じ綴りと階層にします。上の`ExternalAssets` / `UI` / `Icons`は例です。アセットがもともと見える場合に、この宣言があっても問題は起きません。

アセットをVerse用フォルダへ移動・複製するのは避けてください。レベルの参照や、元のフォルダ側の更新がずれてしまいます。

## 名前の衝突に注意

公開すると、別フォルダの同じ名前のアセットや、自作の名前と衝突することがあります。同名アセットは、moduleパスで区別してください。

名前が衝突した場合は、修飾子（moduleパス）を付けてあげます。既存の`<public>` module宣言が衝突の原因になっていないかも見ましょう。Verseから使うアセットはVerse用フォルダに集約して、この公開用のmoduleは増やさないようにします。

## やってしまいがちなこと

3593を消すためにアセットを移動・複製するのは避けましょう。公開範囲を広げすぎると、プロジェクト全体の名前がぶつかりやすくなります。

## 関連
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
