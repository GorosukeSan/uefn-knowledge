# .verse ファイル名の一意性とアセットモジュールの公開

> 要約: プロジェクト全体での .verse ファイル名の衝突と、別フォルダのアセットを Verse から使うときの internal モジュールエラー（3593）の回避。ファイル追加・改名・アセット参照の追加時に使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- 別フォルダでも同じ basename の .verse があるとコンパイルエラーになる。
- v42 まで: Verse 用フォルダ以外のアセットのモジュールは既定で internal で、`using` するとエラー 3593（Invalid access of internal module）。片側だけ確認（原本の記録に版が無い）。
- v43.00 のリリースノートでは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされている（公式ドキュメント）。v43 以降で 3593 が出るかは v44.00 時点で未検証。
- 3593 が出たら、アセットを動かさずに module 宣言で公開する（→ [05_Tooling_AIWorkflow/DesignerAssetModuleExposure](../05_Tooling_AIWorkflow/DesignerAssetModuleExposure.md)）。アセットの移動や複製はしない。
- アセットを移動・複製すると、レベル参照や別の場所での更新がずれる。

## 解決策

### 1. ファイル名は大小文字を無視して全体で一意にする
- 新規作成前に Content 全体を大小文字無視で照合する。確認スクリプトを用意しておく。
- 改名時は Verse とドキュメントの旧名参照を全検索し、BuildAll の診断が空になるまで確認する。

### 2. アセットは移動せず、Content 直下の module 宣言で公開する
- 同じフォルダの中なら宣言は要らない。`.verse` を置いたフォルダの子フォルダのアセットは、**相対の `using { Materials }`**（子フォルダ名だけ）で参照でき、ビルドも実行も通った（確認済み（v43.00。ビルドと実機））。絶対パス（`/<作者>@fortnite.com/<プロジェクト>/...`）を書かないので、フォルダごと別のプロジェクトへ移しても Verse を直さずに済む（配布用の部品はこの形にする）。
- アセットの生成クラスはプロジェクトに `<scoped>`（v43.00 の digest）なので、それを引数・戻り値に持つ関数は `<public>` にせず `<internal>` にする（→ [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md) の 3593 (d)）。
- Content 直下に公開用の .verse を 1 つ置き、必要な階層だけ `X<public> := module:` を入れ子で宣言する。参照元をコメントで残す。
- 同名アセットが別フォルダにある点に注意する。エンジニアが管理するアセットは 1 つのフォルダに集約し、この公開口を増やさない。

```verse
# 断片: Content 直下の公開用ファイル
ExternalAssets<public> := module:
    Props<public> := module:
        Meshes<public> := module {}
```

### 3. Content のフォルダ名は Verse の module になる。識別子と同じ名前を付けない（ビルドで確認（v43.10））
- アセット用に `Content/<名前>` のフォルダを作った直後、BuildAll が 3588 / 3532 で失敗した。フォルダ名が、Verse 側の識別子（使っている部品の型名・フィールド名）と同じで、あいまいになったため。フォルダを別の名前へ移すと 0 エラーに戻った。
- アセット用のフォルダは、Verse で使う識別子と被らない名前にする（例: 1 語の英単語ではなく、`<用途>Shot`・`<用途>Assets` のような組み合わせ）。エージェントにアセットを作らせるときは置き場所のフォルダも指定する。
- Verse のコードと同じ名前のフォルダにアセットを置く問題（3593）は [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md) の 7。

- UEFN を開いたまま、ディスク上で `.verse` を消さない（フォルダの改名と同じ型。アンチパターンを参照）。エディタが消したファイルを一覧に持ち続けて 3000（`Error getting text contents of snippet`）になった（ビルドで確認（v43.10））。空のファイルを作って数秒後に消す小細工で一覧の更新を促したら、MCP が切れてエディタが落ちた（ログは Verse クラスの entity の Serial size mismatch。失敗中のビルドでクラスの定義とレベルの保存データがずれたためと推測。未検証）。開いている間の削除は MCP かエディタで行い、ディスクで消してしまったら、ビルドが通るのを確かめるまで保存せずに UEFN を開き直す（[05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)）。

## アンチパターン
- 3593 を避けるためにアセットを Verse 用フォルダへ移動・複製する。
- UEFN を開いたまま、ディスク上で Verse のフォルダの名前を変える（例: `Map` → `Maps`）。UEFN は古いフォルダの名前を覚えていて、ビルドが「Error getting text contents of snippet」（3000）になり、古い場所を消したあとも新しいフォルダのモジュールの型が「Unknown identifier」（3506）のまま見えなかった（ビルドで確認（v43.00））。開いている間の移動・改名は MCP の `VerseToolset.Move`（またはエディター）で行う。ディスクで変えてしまったら、別の新しい名前へ `VerseToolset.Move` で移すと直った。AI に書かせたファイルも、開いている間は `VerseToolset.WriteFile` で書き込むと確実。
- 同じプロジェクトの中のモジュールを `using { /<アカウント>@fortnite.com/<プロジェクト>/... }` の絶対パスで参照する（**設計ミス**）。Verse パスにはログイン中のアカウントが入り、別のアカウントで開くと変わる（[05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md) の 7）。同じプロジェクトに収まる範囲は、プロジェクトの根からの相対（`using { Lib.Systems.Player }`、`using { Game.Flow }`）で書く。`/<プロジェクト>/...` も避ける。絶対パスが要るのは、エンジンの標準モジュール（`/Verse.org/`・`/Fortnite.com/`・`/UnrealEngine.com/`）だけ。AI にコードを書かせるときは指示に明記し、書いた後に `@fortnite.com/` を grep して 0 件を確かめる。

## v43 での変更
- v43.00 のリリースノートでは、リフレクトされたアセットを持つモジュールはプロジェクト全体から見えるとされ、アセットリダイレクタを Verse に反映する設定も追加された（公式ドキュメント）。v43 以降で 3593 が出るかは v44.00 時点で未検証（公開用 module 宣言が不要になる、または名前衝突を起こす可能性がある）。

## 関連
- [01_VerseLanguage/CompileErrorCodes](../01_VerseLanguage/CompileErrorCodes.md)
- [02_SceneGraphDesign/SystemKitFolderConvention](../02_SceneGraphDesign/SystemKitFolderConvention.md)
- [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md)
- [05_Tooling_AIWorkflow/RevisionControlLoreNotes](../05_Tooling_AIWorkflow/RevisionControlLoreNotes.md)
