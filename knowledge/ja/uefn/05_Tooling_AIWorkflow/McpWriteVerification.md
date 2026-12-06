# MCP 書き込みの検証（読み戻し・遅延再読・保存確認）

> 要約: MCP でレベルやアセットを変更したら「即読み戻し → 1.5〜2 秒後に再読み戻し → 保存 → 保存の確認」までを 1 セットにする。チェックアウト取り消し・未保存消失・未ロード null の誤認を防ぐ。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（節ごとに印を付ける。エディタ・ビルド・実機を観察した結果）

## 問題 / 背景
- `SetComponentProperty` などが成功を返しても値が入っていないことがある。
- 書き込み先パッケージを他者がチェックアウト（ロック）していると、エディタが少し後（〜1.5 秒）に `Undo Set Property` / `Undo Create Entity` で書き込みを取り消し、ダイアログで停止する。この間 MCP は応答しない。取り消しは最初の読み戻しより後に起きる。
- 未保存の変更は、レベル再読込・再起動・同期で消える（多数のデバイス参照が一斉に null に戻った事例）。
- 未ロードのアセット参照は null として読める。「未設定」と誤認して推定値で埋め、逆の値を入れた事例がある。
- 同じ値の書き込みは「変更なし」と判定されて保存されないことがある。

## 解決策

### 1. 書き込み直後と遅延後の二度読み
```python
import time

def write_and_verify(set_fn, get_fn, expected):
    set_fn(expected)
    if get_fn() != expected:
        raise RuntimeError("書き込み失敗")
    time.sleep(1.5)
    if get_fn() != expected:
        raise RuntimeError("取り消された: 他者がチェックアウト中の可能性。ダイアログを閉じて確認")
```
- このコードは UEFN の外の MCP クライアント（通常の Python）用。`execute_python` の中では `time.sleep` のような同期の待ちは実行前に拒否されるので使わない（[PythonMcpDeadlockAvoidance](PythonMcpDeadlockAvoidance.md)）。
- 同値書き込みでは取り消しを区別できない点に注意。ログに「チェックアウトできません」「Undo ...」が出ていないかも見る。

### 2. 読む前にロード
- アセット参照は `AssetTools.load_asset`（または `get_dependencies` の依存先を先に読み込み）してから読む。null を「未設定」と判断しない。

### 3. 着手前に dirty を確認
- 対象アセット・レベルの `is_dirty` を見る。true ならユーザーの未保存変更 → 先に保存してもらう（またはその変更ごと先に保存）。巻き込み・消失を防ぐ。
- UMG を MCP で触る前は、`is_dirty=false` を確認し `.uasset` をリビジョン管理外のフォルダへ退避する。

### 4. 保存とその確認
- 外部アクタは `SceneTools.save_actor` で 1 台ずつ、アセットは `save_assets`。
- 確認項目: `.uasset` の更新時刻、ログの `Saving Package`、保存時の AssetCheck エラーなし、`is_dirty` が false。OFPA（外部アクタ）ではレベル本体パッケージは dirty にならないのが正常。
- 新規外部アクタは `save_assets` が「Asset does not exist」で失敗する → エディタで保存してもらう。
- **レベルに置いた Verse entity のパッケージ**（`Content/<Proj>/<entity 名>.uasset`）は、v43.00 の `AssetToolset.SaveAsset` では「Asset does not exist」、`LevelToolset.SaveActor` では「not valid Actor」で保存できない（片側だけ確認・v43.00）。エディタ内 Python（`PythonScriptingTools.execute_python`、引数は `script: {"language": "Python", "content": …}`）で次を実行すると保存でき、レベル本体は dirty にならない:
  ```python
  # 断片（`entity_paths` は保存したい entity のパスの配列）
  import unreal
  pkgs = [unreal.find_object(None, path).get_outermost() for path in entity_paths]   # path は /Proj/Map.Map:PersistentLevel.LevelEntity.LevelEntity.<entity 名>
  unreal.EditorLoadingAndSavingUtils.save_packages([p for p in pkgs if p.get_name() != "/Proj/Map"], False)
  ```
  `BaseEntity` に `get_external_package` は無い。保存の確認はファイルの更新時刻で行う。
- 「変更なし」で保存されないときは、別のプロパティを同じ値で書き直して変更扱いにしてから保存する。
- **保存は対象のパッケージだけ**（片側だけ確認・v43.10）: `EditorLoadingAndSavingUtils.get_dirty_map_packages()` / `get_dirty_content_packages()` から、実行時にしか変わらない デバッグ用の受け口の entity などを除いて `save_packages(pkgs, True)`。

```python
import unreal

# dirty なパッケージから、保存したくないもの（実行時にしか変わらない デバッグ用の受け口など）を除いて保存する
dirty = list(unreal.EditorLoadingAndSavingUtils.get_dirty_map_packages()) + \
        list(unreal.EditorLoadingAndSavingUtils.get_dirty_content_packages())
exclude_names = {"/Proj/MyDebugEntity"}  # 自分の除外対象に置き換える
to_save = [p for p in dirty if p.get_name() not in exclude_names]
unreal.EditorLoadingAndSavingUtils.save_packages(to_save, True)
```

- MCP の変更で dirty の印が付かず、「未保存の一覧が空」になることがある。ディスクに書かれたかは、リビジョン管理の状態確認やファイル履歴で確かめる（このときは自動バックアップのリビジョンに入っていた）。
- 保存しなかった場合は、作業記録に「未保存 / 保存済み / 読み戻し済み」を明記し、レベル保存を人の作業として残す。

### 5. 配置の全数照合
- 配置後は Transform・設定値・参照の結線を全数読み戻し、不一致 0 件を確認してから完了とする。座標は `SceneTools.trace_world` や撮影など別系統でも確かめる（[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)）。

### 6. 削除前の参照確認
- 参照元が残るアセットを `AssetTools.delete` するとモーダルで止まる。全保存 → `get_referencers` が空 → 削除の順。

### 7. まとめて戻すときにエディタの UNDO を使わない（片側だけ確認・v43.10）
- 調べるために変えた値を `TRANSACTION UNDO` でまとめて戻したところ、取り消しの位置がずれ、関係のない多数の prop の物理が False になった。保存前だったので、dirty を外してパッケージを読み込み直して戻した。
- まとめて戻すときは、変える前の値を記録して書き戻すか、保存せずにレベルを開き直す。
- 止めたエージェントの未保存の変更が、知らないうちに保存されていたこともあった。作業を止めた後は、未保存の一覧とどれが保存済みかを確かめてから片付ける。

### 8. 「保存した」「書いた」が成功を返しても反映されていない例（片側だけ確認・v43.10〜v43.12）
- **Python の一括変更は、dirty の印が付かず保存されないことがある**。多数のアセットを変えたつもりが、既存の一部は印が付かず保存されず（保存件数が変更件数より少なかった）、開き直すと元に戻った。Niagara の `SetEmitterData` も変更済みの印を付けない（Python で `modify()` してから保存する）。保存件数 = 変更件数の突き合わせと、ファイルの更新時刻の確認を毎回入れる。
- **失敗した書き込みでもパッケージが dirty になる**。BuildAll の前に未保存の一覧が空であることを確かめる（保存ダイアログで MCP が止まる）。Verse を作り直した後は、ロック中の entity の保存済み部品が「今は存在しない古いクラスのインスタンス」の警告とともに未保存になることがある。止まったら UEFN を保存せずに再起動する（起動時のコンパイルが未保存を自動保存する運用）。ログに `Rollback failed` が出たら BuildAll を重ねず再起動する。
- **prefab の保存が読み取り専用（他人のロック）だと、変更が黙って元に戻る**。複数の prefab を置換して一部が元の形に戻っていた。MCP の保存は成功を返し、原因はファイルのチェックアウト状態だった。保存後に必ず読み直す（保存の成功応答だけで済ませない）。ロックが解けてからの再実行で保存できた。
- MCP の接続切れで書き込みだけ落ち、部品の追加が抜けた例がある。書いた後は部品の数・値を読み戻して突き合わせる。
- 他者がロック中のアセットには書かない。変更内容は記録（ロック待ちの節）に控え、ロックが解けて状態がクリーンになったのを確認してから、書く → 読み戻し → 保存の順に進める。
- スクリプトで実行時間のキー（フレーム・tick）を入れたときも、保存の前に読み戻して数値で比べる（[SequencerAndAnimationPython](SequencerAndAnimationPython.md)）。
- エディタ操作は 1 回の起動で重い処理（多数の撮影、マテリアル再構築の繰り返しなど）を繰り返すと `D3D12BindlessDescriptors.cpp: Hit D3D12 device limits on descriptors` で落ちた（2 回再現）。途中でエディタを再起動する。

## アンチパターン
- 「成功」の戻り値だけで完了報告する。
- 読み戻しを書き込み直後の 1 回だけで済ませる。
- 未保存のまま作業を終え、記録にも書かない。
- ユーザーの未保存変更がある状態で BuildAll や変更を行う。

## 関連
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md)、[McpConnectionAndCallSafety](McpConnectionAndCallSafety.md)、[VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
