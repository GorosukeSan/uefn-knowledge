# UMG の Verse フィールドと View Binding（WBP と Verse のデータ連携）

> 要約: Widget Blueprint（WBP）に Verse フィールドを持たせ、View Binding で見た目に反映するときの規約。既定値（無いとエラー 3600）、表示切替（bool → Visibility は false = Collapsed）、アイコン、グリッドの空き枠、イベントの扱い、開き直したあとにフィールドが消える・クックだけ 3506 になる問題と、その対処をまとめる。
> 対象: UEFN v43.12 ／ 確かさ: 片側だけ確認（項目ごとに印を付けた）

## 問題 / 背景
- WBP の Verse フィールドに既定値が無いと、Verse で `W_X{}` を生成した瞬間にエラー 3600。
- texture 型フィールドは「未設定」に戻せない。
- bool → Visibility の自動変換は false = **Collapsed（大きさ 0）**、true = **Visible**。これがレイアウト崩れとクリック奪取を起こす。

## 解決策

### 1. WBP は Verse のクラスとしてそのまま使う
- Verse 公開された WBP は Verse クラスとして生成される。初期化・書き換え・イベント待ちを直接書ける。
- 選択肢が複数あるイベントは race で enum / int に変換する。

```verse
# 断片: W_ExampleMenu は WBP 由来の型なので型チェックできない。edit_choice は自作の enum（TakePhoto / Close）。
# <suspends> の関数の中で AddWidget した直後に書く（呼び出し元は spawn か suspends の文脈）
Root := W_ExampleMenu{Title := TitleText, ShowHint := true}
set Root.Thumbnail = NewTexture            # フィールドを直接書く
Choice := race:
    block:
        Root.TakePhotoClicked.Await()
        edit_choice.TakePhoto
    block:
        Root.CloseClicked.Await()
        edit_choice.Close
```

### 2. フィールドの既定値は必ず入れる
- string / message などは、生成時に値を入れる（`W_ExampleMenu{SelectedId := ""}`）か、WBP 側で既定値を設定する。無いとエラー 3600。
- texture 型は既定値必須。MCP の `EditVerseField(newDefaultValue)` 等でエディタ側に入れておけば Verse 側の初期化は不要。

### 3. 表示・非表示は logic フィールド → Visibility バインドで行う
- 文言を空文字にして消さない。文言は固定値を一度入れ、`ShowX:logic` を `Conv_BoolToSlateVisibility` で Visibility にバインドする。
- アイコンが無いスロットは texture を空にできないので、前の値を残したまま `Slot<N>HasIcon = false` で隠す。
- ボタンを隠すときは、ボタンだけでなく背景・文字の Visibility にも同じフィールドをバインドする（背景だけ残る事故を防ぐ）。

```verse
# 断片: Verse 側は logic フィールドを書き換えるだけ。Visibility へのバインドは WBP 側
set Root.ShowHint = false
```

### 4. bool→Visibility の副作用を避ける
- **グリッドの崩れ**: UniformGridPanel は Collapsed の子を除いて行列を数え直す。空き枠を Collapsed にするとレイアウトが引き伸ばされる。
  - (a) カードを常時表示の Overlay スロットで包み、空き枠画像を下に敷く。
  - (b) 空き枠も表示したまま float フィールドで `RenderOpacity = 0.25` にし、押しても何もしない（パッドのフォーカス到達性も保てる）。
  - false = Hidden にする変換ピンは MCP では書けない。
- **クリック奪取**: true で `Visible` になり、親で設定した `HitTestInvisible` を上書きしてボタンのクリックを奪う。ボタンより手前の装飾画像は Visibility を HitTestInvisible に固定し、**RenderOpacity（0 / 1）で出し分ける**。
- 数字テクスチャは Image 0〜9 を並べて bool で出し分ける（画像の選択は WBP 側、Verse は bool だけ）。

### 5. 一覧・数値表示の小技
- 人数が変わる一覧は TextBlock 1 つに、Verse 側で改行を入れて Join した message を渡す。プレイヤー名は agent を localized message に埋め込み、string にしない。
- 残り回数などは `Ceil` で切り上げて「あと 1 回」が 0 と表示されないようにする。

### 6. UI はスロット番号だけを出力し、番号→実体の対応はゲーム側が持つ
- 一覧系の WBP は int 引数の event でスロット番号だけを送る。入力はスロットごとの名前・価格・アイコン・アイコン有無の Verse フィールド（`Slot<N>Name` など）。
- 番号→商品の対応は Scene Graph 側の配列（entity 参照）が持つ。UI 用の数値 ID と永続 ID を二重管理しない。
- ボタン番号をイベント引数 int で 1 本化する（`ButtonPressed(N)` のような event 1 本）と配線が 1 本で済む。

### 7. 入れ子の WBP へのバインド（未検証）
- 親 WBP のフィールド → 子 WBP の Verse フィールド → 子の TextBlock という 2 段バインドが更新通知を伝えるかは未検証。効かない場合は親のフィールドを子の中の部品へ直接バインドする（ただし子の Condition による演出合図は別手段が要る）。
- event 型フィールドを持つ WBP は 3D UMG 用 `_entity` クラスが生成されなくなる（未検証: 版と確かめた方法の記録が無い）。

### 7b. Verse フィールドが生成クラスに出ないときは、WBP を開いてから Compile → 保存 → BuildAll（片側だけ確認（v43.00、実機のみ））
- 読者向けの手順はここに一本化している（症状は 8）。MCP なら `EditorAppToolset.OpenEditorForAsset` → `UMGToolSet.CompileWidgetBlueprint` → 保存 → `VerseToolset.BuildAll`。
- v43.00 の実機での観察: この手順でフィールドが生成クラスに出た。開かずに AddVerseField / Compile / 保存 / Build だけでは出なかった。プロジェクトを開き直したあとも、もう一度開いてからビルドして出た。
- なぜ 8 の操作では戻らず、この手順で出たのかは分かっていない（記録は別の機会のもの）。

### 8. v43.00: Verse フィールドが生成クラスから消えることがある（片側だけ確認（v43.00、エディタのみ））
- プロジェクトを開き直したあと、WBP の Verse フィールドが生成された Verse クラス（`<WBP名>` と `<WBP名>_entity` の両方）から消え、フィールドを書くコードが 3506（`Unknown member ... in <WBP名>_entity`）になった。`ListVerseFields` ではフィールドが残って見える。
- 次の操作では戻らなかった: WBP のコンパイル、保存、`EditVerseField`、新しいフィールドの `AddVerseField`、ビルドが通る状態での開き直し。複製した WBP にも `_entity` 型は作られるが、フィールドは出なかった。
- ログには `ClassSuper path '/verse.org/SceneGraph/UI/umg_widget' that is not registered. Nulling out.` が毎回出ていた（開き直す前にも出ていた。原因かどうかは分からない）。
- 戻す手順は 7b にまとめてある。この節の記録は「上の操作では戻らなかった」という観察で、7b の手順との違いの理由は分かっていない。回避が要る場合の方針: 実行時に値を変える必要が無い文言は、Verse フィールドを使わず WBP に直接書く（3D UMG の看板 → [WorldSpaceWidgets](WorldSpaceWidgets.md) の 5）。Verse フィールドを使う WBP は、開き直したあと BuildAll が通るかを最初に確かめる。
- Verse フィールドを外すときは、`RemoveVerseField` だけでは View Binding が残り、WBP のコンパイルが「プロパティ パス … None が無効」で失敗する。MVVMToolset の `ListWidgetViewBindings` で探し、`RemoveWidgetViewBinding` で外す（[05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)）。

### 9. ボタンを外から押す（MCP・テスト）ときの event の型（ビルドで確認（v43.00））
- UMG のボタンの event は `event(tuple())` と `event(tuple(int))` の 2 種類。`event(tuple())` は Verse から `Signal` できる（型の話。ここまでがビルドで確認）。本物のクリックと同じ経路を通る（未検証: 実行時の動きは見ていない）。
- v43.00 時点では、1 要素のタプル `tuple(int)` の値を Verse で作れない（5 通り試してすべて不可）。そのため `event(tuple(int))` は Verse から Signal できない。
- 番号付きのボタンを外から押すときは、「本物のクリック」と「外から渡された番号」の早い方を待つ（race）形にし、通常のクリックの挙動は変えない。

### 10. セッションのクックだけ 3506 になる・新しい WBP のフィールドが digest に出ない（片側だけ確認（v43.10、エディタのみ）。原因は未特定）
- エディタの BuildAll は通るのに、セッション開始時のサーバー側のビルドで `Script error 3506: Unknown member '<フィールド>' in '<WBP>'` が出て cook_failure になった。MCP（VerseFieldsToolset）で足したフィールドが、ディスクの .uasset に入っていなかったと見られる（未検証: 原因）。WBP を保存し直し、.uasset のバイナリにフィールド名があるのを確かめてからセッションを始めると通った。
- 新しく作った WBP で、digest のクラスが空になり Verse から Unknown member になった。コンパイル・保存・`EditVerseField` での 1 項目の編集でも、アセットの `VerseClassFields` タグが書かれなかった。フィールドが正しく出ている既存の WBP に中身をまとめて回避した（8 と同じ系統かは未検証）。
- WBP を作り直した後は digest が古いまま。エラーの行を一時的に外してビルドし、digest を作り直してから名前を確かめる。
- WBP を読み込み直すと、ボタンのクリックの配線が外れることがあった。Verse フィールドのパネルでフィールドを一度編集 → コンパイル → 保存で戻った。
- texture 型のフィールドは既定値が必須。小さな透明 PNG を `TextureToolset.ImportFile` で取り込んで入れる。

### 11. MCP で作った WBP は、エディタで開いてコンパイル・再保存しないと再起動後に Verse が壊れうる（片側だけ確認（v43.12 実機）。クラッシュまで再現し、復旧手順も実施）
- 10 の「新しい WBP の digest が空になる」の続き。ビルドは、そのときエディタのメモリ上にあったクラス情報で通っていたが、.uasset には `VerseClassSettings` / `VerseClassFields` が無かった。UEFN を再起動すると、起動時コンパイルが `3506 Unknown member <フィールド> in <WBP>` で失敗し、Verse クラスが placeholder のままレベルを読み込んで、別 entity の `Serial size mismatch` で UEFN が落ちた。コンパイルは「未保存」扱いにならないので、保存対象にならない。
- 復旧: Verse の参照側ファイルを一時的にプロジェクト外へ → UEFN 起動 → WBP を開いてコンパイル → `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)` → .uasset に `VerseClassFields` があることを確認 → ファイルを戻して BuildAll。直前の BuildAll が `3594`（struct のフィールドに `<internal>`）で失敗して `Rollback failed` が出た場合は、先に struct を class にする。
- 予防: MCP で WBP を作った・フィールドを足したら、その場で WBP を開いてコンパイル → `save_asset`（`only_if_is_dirty=False`）し、.uasset の文字列で確認してから終える。

## アンチパターン
- string フィールドを既定値なしで追加し、生成時に 3600。
- 文言を "" にして非表示扱いにする。
- グリッドの空き枠を Collapsed にする。
- 装飾画像の表示切替を bool→Visibility で行い、下のボタンが押せなくなる。
- `RemoveVerseField` だけで Verse フィールドを外し、View Binding を残す（コンパイルが失敗する）。

## 関連
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UMGAnimationTrigger](UMGAnimationTrigger.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
