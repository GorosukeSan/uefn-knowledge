# Landscape: 編集レイヤー・Nanite・Python からの操作（UE6）

> 要約: UE6の地形を編集レイヤーやNaniteで触るときの話です。Pythonでレイヤーは操作できますが、地形そのものは作れず、Naniteは親の`Landscape`に設定しないと変わりません。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

Landscapeはエンジン本体の機能なので、プラグインを有効にしなくても使えます。関係してくるプラグインは次の4つです。

| プラグイン | 役割 | 状態 |
|---|---|---|
| Landscape Patch | メッシュなどに付けて動かすと、地形が追従するパッチ | 正式版 |
| Landmass | 地形ブラシ（Waterが依存） | フォルダはExperimental |
| Virtual Heightfield Mesh | RVTの高さから遠景まで細かく描く。地形データは持たない | Experimental、既定で無効 |
| Mesh Partition | 大規模なメッシュ地形。Landscapeとは別の仕組み | Experimental |

## Pythonでレイヤーを操作する

```python
import unreal

ss = unreal.get_editor_subsystem(unreal.LandscapeEditorSubsystem)
land = ss.get_landscapes()[0]

name = ss.create_edit_layer(land, "Roads")      # 一番上に追加され、名前が返る
ss.rename_edit_layer(land, "Roads", "Paths")
ss.move_edit_layer(land, "Paths", 0)            # 0 が一番下
ss.set_edit_layer_heightmap_alpha(land, "Paths", 0.5)  # 範囲は -1 から 1
ss.set_active_edit_layer(land, "Paths")

for layer in ss.get_edit_layer_names(land):     # 下から順
    unreal.log(layer)
```

`LandscapeEditorSubsystem`は、Pythonなどから編集レイヤーを操作できるAPIです。上の例は一番上にレイヤーを足して、名前を変え、一番下へ移動してから、高さの強さを調整しています。自分の地形があるマップで実行してください。各呼び出しはエディタで確認していますが、この形のまま通して実行するのは未検証です。

うまくいかない場合は`RuntimeError`になり、理由が文章で出ます。同じ名前、存在しない名前、ロック中のalpha変更、範囲外の値などです。

このAPIはExperimentalで、予告なく変わると明記されています。MCPのツール一覧にも出ないので、MCPから使いたい場合はPython実行ツール経由で呼んであげます。

## 編集レイヤーの種類

レイヤー無しの地形は5.7で廃止されていて、今はすべての地形が編集レイヤーを持ちます。

| 種類 | 手で塗れるか | 備考 |
|---|---|---|
| 普通のレイヤー | はい | |
| Procedural | いいえ | ブラシやパッチの結果 |
| Splines | いいえ | 地形に1つだけ |
| Patch | いいえ | Landscape Patchが描く |

塗りたいのに塗れないときは、Procedural・Splines・Patchのレイヤーを選んでいないか見てみましょう。塗る場合は、普通のレイヤーを作ります。

レイヤーの数には上限があり、プロジェクト設定`MaxNumberOfLayers`（既定8）で決まります。9個目や、2つ目のSplinesを作ろうとすると失敗します。

## 地形は手で作る

Pythonの`spawn_actor_from_class(unreal.Landscape, ...)`や、MCPのアクター追加では地形を作れません。`LandscapePlaceholder`ができて、すぐに消えてしまいます。地形を作るときは、地形モードのNew LandscapeパネルでCreateボタンを押してください。

## Naniteを有効にする

プロパティ`bEnableNanite`（Pythonでは`enable_nanite`）は、既定で無効です。ここで注意なのが入れる場所です。World Partitionの分割プロキシに直接入れても変わりません。親の`Landscape`に入れると、全部のプロキシに反映されます。

また、有効にしただけではNaniteメッシュは作られません。CVarの`landscape.Nanite.LiveRebuildOnModification`を1にしてから、`enable_nanite`をFalse → Trueと切り替えるとビルドが走ります。64プロキシで約70秒かかりました。終わったら0に戻しておきましょう。

| CVar | 既定 | 意味 |
|---|---|---|
| `landscape.RenderNanite` | 1 | Naniteで描く |
| `landscape.Nanite.LiveRebuildOnModification` | 0 | 編集のたびに作り直す |
| `landscape.Nanite.MultithreadBuild` | 1 | 並列ビルド |
| `landscape.Nanite.UpdateLag` | 0.25 | 変更からビルドまでの秒数 |

既定では、地形を編集してもNaniteの表示は更新されません。継ぎ目が見える場合は、`bNaniteSkirtEnabled`と`NaniteSkirtDepth`でスカートを付けてあげます。

## Landscape Patch

`ULandscapeCircleHeightPatch`は円形の高さ、`ULandscapeTexturePatch`はテクスチャで高さやウェイトを描くパッチです。アクターに付けて、`AssignToLandscape`で対象の地形とレイヤーを指定します。重なる順番は`SetPriority`で決めます。以前のPatch Manager（ブラシ方式）は廃止されました。

## 中で何が起きているか

編集レイヤーの合成はBatched Mergeにまとめられ、以前のLocal / Global MergeのCVarは非推奨になっています。どこが変わったかは、`landscape.ShowDirty`で強調表示して見られます。

RVTに書き込みたい場合は、`RuntimeVirtualTextures`に書き込み先を並べます。通常の描画もするか、RVTだけに描くかは`VirtualTextureRenderPassType`で選びます。

World Partitionのマップでは、地形が`ALandscapeStreamingProxy`に分かれ、それぞれが別のアクターファイルになります。そのため`get_landscapes()`で返ってくるのは親の`Landscape`だけで、分割プロキシは含まれません。

## ほかの機能と一緒に使う

PCGは地形を読む側です。`Get Landscape Data`と`Surface Sampler`を使うと、地形の上に点を打てます。`UPCGComponent`は、既定では地形が変わると反応して作り直します。地形を書き換えるPCGノードは、2026-11のmainでは見つかりませんでした。

Waterで地形を削りたい場合は、編集レイヤーを持つ地形と、ブラシの登録が必要です（[Water](Water.md)）。

古いコードを移すときは、非推奨の警告を確かめてください。地形のヘッダには、5.7で非推奨になったものが多くあります。また、公開されているVerseのAPIには、地形を操作する型がありません（2026-11のmain時点）。

## 確認したこと
- エディタで確認: レイヤーの上限と2つ目のSplinesの失敗、Pythonの各呼び出し、MCPのツール一覧に出ないこと、PythonやMCPで地形が作れないこと。
- エディタで確認: Naniteは親の`Landscape`に入れると反映されること、ビルドの走らせ方、PCGで地形上に点を打てること。
- 未検証: Pythonの例を、この形のまま通して実行すること。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Water](Water.md)
- [WorldPartition](WorldPartition.md)
