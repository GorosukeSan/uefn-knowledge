# .verse ファイル名の一意性とアセットモジュールの公開

> 要約: 同じ名前の.verseファイルを作ってコンパイルエラーになったり、別フォルダのアセットをusingしてinternalモジュールのエラー（3593）が出たりして困ったときの避け方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 1. 同じ名前のファイルは作れない

別々のフォルダに置いても、同じ名前の.verseファイルがあるとコンパイルエラーになります。大文字と小文字の違いは無視されるので、新しく作る前にContent全体を大小文字無視で照合しておきましょう。確認スクリプトを用意しておくのがオススメです。

改名する場合は、Verseとドキュメントに旧名の参照が残っていないか全検索してあげます。そのうえで、BuildAllの診断が空になるまで確認してください。

## 2. アセットは移動せずに公開する

```verse
# 断片: Content 直下の公開用ファイル
ExternalAssets<public> := module:
    Props<public> := module:
        Meshes<public> := module {}
```

Verse用フォルダ以外にあるアセットのモジュールは、v42までは既定でinternalでした。そのため`using`すると、エラー3593（Invalid access of internal module）になります。

v43.00のリリースノートでは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされています。もし3593が出た場合は、上のようにContent直下の公開用の.verseで、module宣言をしてあげましょう（→ [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)）。必要な階層だけ`X<public> := module:`を入れ子で宣言して、参照元はコメントで残しておきます。

アセットの移動や複製はしないでください。レベルの参照や、別の場所での更新がずれてしまいます。同じ名前のアセットが別フォルダにある点にも注意して、エンジニアが管理するアセットは1つのフォルダに集約し、公開口は増やさないようにします。

### 同じフォルダの中なら宣言はいらない

`.verse`を置いたフォルダの子フォルダのアセットは、子フォルダ名だけの相対の`using { Materials }`で参照できます。絶対パス（`/<作者>@fortnite.com/<プロジェクト>/...`）を書かないので、フォルダごと別のプロジェクトへ移してもVerseを直さずに済みます。配布用の部品はこの形にしておきます。

アセットの生成クラスは、プロジェクトに`<scoped>`です。そのため、アセットの型を引数や戻り値に持つ関数は、`<public>`ではなく`<internal>`にします（→ [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)の3593 (d)）。

## 3. フォルダ名と識別子をかぶらせない

Contentのフォルダ名は、Verseのmoduleになります。アセット用に`Content/<名前>`のフォルダを作った直後、BuildAllが3588 / 3532で失敗したことがあります。フォルダ名がVerse側の型名・フィールド名と同じで、あいまいになったのが原因で、別の名前へ移すと0エラーに戻りました。

アセット用のフォルダは、1語の英単語ではなく`<用途>Shot`・`<用途>Assets`のような組み合わせにするとかぶりにくいです。エージェントにアセットを作らせるときは、置き場所のフォルダも指定してあげましょう。

Verseのコードと同じ名前のフォルダにアセットを置く問題（3593）は、[02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)の7にまとめています。

## UEFNを開いたまま消したり改名したりしない

開いたままディスク上で`.verse`を消すと、エディタが消したファイルを一覧に持ち続けて、3000（`Error getting text contents of snippet`）になりました。一覧を更新させようと、空のファイルを作って数秒後に消したところ、MCPが切れてエディタが落ちています。

開いている間の削除は、MCPかエディタで行います。もしディスクで消してしまった場合は、ビルドが通るのを確かめるまで保存せずに、UEFNを開き直してください（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)）。

フォルダの改名（例: `Map` → `Maps`）も同じです。UEFNは古いフォルダ名を覚えていて、ビルドが「Error getting text contents of snippet」（3000）になりました。古い場所を消しても、新しいフォルダのモジュールの型は「Unknown identifier」（3506）のまま見えませんでした。

開いている間の移動や改名は、MCPの`VerseToolset.Move`かエディタで行います。ディスクで変えてしまったときは、別の新しい名前へ`VerseToolset.Move`で移すと直りました。AIに書かせたファイルも、開いている間は`VerseToolset.WriteFile`で書き込むと確実です。

## 自分のプロジェクトは相対パスで参照する

同じプロジェクトの中のモジュールを`using { /<アカウント>@fortnite.com/<プロジェクト>/... }`の絶対パスで参照するのは、設計ミスです。Verseパスにはログイン中のアカウントが入るので、別のアカウントで開くと変わってしまいます（[05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)の7）。

プロジェクトに収まる範囲は、`using { Lib.Systems.Player }`や`using { Game.Flow }`のように、根からの相対で書きます。`/<プロジェクト>/...`も避けてください。絶対パスが要るのは、`/Verse.org/`・`/Fortnite.com/`・`/UnrealEngine.com/`のエンジン標準モジュールだけです。AIに書かせるときは指示に明記して、書いた後に`@fortnite.com/`をgrepして0件か確かめましょう。

## v43での変更

v43.00では、アセットリダイレクタをVerseに反映する設定も追加されました。公開用のmodule宣言が不要になる可能性や、逆に名前衝突を起こす可能性もあります。v43以降で3593が出るかは、まだ確認していません。

## 確認したこと
- 片側だけ確認（版の記録なし）: v42まで、Verse用フォルダ以外のアセットのモジュールが既定でinternalで、3593になること。
- 公式ドキュメント（v43.00のリリースノート）: アセットを持つモジュールがプロジェクト全体から見えることと、アセットリダイレクタの設定。v43以降で3593が出るかは、v44.00時点で未検証です。
- 確認済み（v43.00、ビルドと実機）: 子フォルダのアセットを相対の`using`で参照できること。
- ビルドで確認（v43.10）: フォルダ名と識別子が同じだと3588 / 3532になること、開いたまま`.verse`を消すと3000になること。
- 未検証: エディタが落ちた原因。ログはVerseクラスのentityのSerial size mismatchで、失敗中のビルドでクラスの定義とレベルの保存データがずれたためと推測しています。
- ビルドで確認（v43.00）: 開いたままフォルダを改名すると3000や3506になること。

## 関連
- [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
