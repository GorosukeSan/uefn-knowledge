# Verse からクリエイティブデバイスを参照する方法と配置の管理

> 要約: デバイスを `@editable` ではなく Verse タグで探す理由と書き方、初期化待ちのリトライ、実行中のタグの付け外し、命名規則、ビルドでは分からない配置・設定漏れの確認。Scene Graph の component から従来デバイスを使うときに読む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00）が中心。節ごとに印を付けた

## 問題 / 背景
- `OnBeginSimulation` がデバイスの初期化より先に走り、DBNO デバイスなどが確率的に取れない。`@editable` で持ったデバイス参照も同じで、`OnBeginSimulation` から（直接、または開始済みラウンドの購読で即時に）呼んだ `npc_spawner_device.SpawnAt` が黙って失敗した（片側だけ確認（v43.00））。
- Scene Graph component の `@editable` デバイス参照は、レベルのデバイスを選べない／割り当てが保存されないことがあった。MCP では非オプション型の `@editable` しかデバイス参照を書けない。
- 複製した仕組みの `@editable` が複製元のデバイスを指したまま残る（3 か所すべてが同じカメラを書き換え、最後の 1 か所だけ有効だった）。
- Verse のビルドが通っても、配置漏れ・タグ漏れ・設定違いは検出されない。タグ 0 件の entity にはイベントが届かない。

## 解決策

### 0. デバイスを使う起点は `OnSimulate` に置く
- `@editable` のデバイス参照でも、タグで探したデバイスでも、最初に呼ぶ処理（`Disable`、`SpawnAt`、イベントの Subscribe、ラウンド購読の開始）は `OnBeginSimulation` ではなく `OnSimulate` に置く。`OnBeginSimulation` の時点ではデバイス側の準備が終わっていないことがある。
- ラウンド購読（`SubscribeRoundStarted` は開始済みなら即実行）を `OnBeginSimulation` で始めると、そのコールバックがデバイス未初期化のまま走る。購読自体を `OnSimulate` で始める。

### 1. タグ検索＋短い間隔のリトライ（suspends の中で）
- `tag` 派生の空クラスをタグにし、`FindCreativeObjectsWithTag` を 0.1 秒間隔・最大 2 秒でリトライする拡張関数を作る。待つ処理は `OnSimulate` など suspends の中に置く。成功してから Subscribe する。
- 時間切れのときはタグ名入りの Print を 1 回だけ出す。
- 1 台であるべきデバイスは先頭を取り、1 台でなければエラーにして開始しない（同タグ 2 台だとどちらが取れるか不定）。

（型チェック済み・v44.00）

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Fortnite.com/Devices }

zone_device_tag := class(tag){}

# 拡張関数: タグのデバイスが現れるまで 0.1 秒間隔で最大 2 秒待つ
(Owner:creative_device).FindDeviceWithRetry(TagType:castable_subtype(tag))<suspends>:result(creative_object_interface, void) =
    var Found:?creative_object_interface = false
    race:
        Sleep(2.0)
        loop:
            # FindCreativeObjectsWithTag は generator を返すので、for で配列にしてから添字で取る
            Targets := for (Object : Owner.FindCreativeObjectsWithTag(TagType)) { Object }
            if (Target := Targets[0]):
                set Found = option{Target}
                break
            Sleep(0.1)
    if (Target := Found?):
        MakeSuccess(Target)
    else:
        MakeError()

zone_user_device := class(creative_device):

    # 呼び出し側: suspends の文脈（例: creative_device の OnBegin）で待ち、成功してから使う
    OnBegin<override>()<suspends>:void =
        Result := Self.FindDeviceWithRetry(zone_device_tag)
        if (Device := Result.GetSuccess[]):
            Print("デバイスが見つかった")
        else:
            Print("タグ zone_device_tag のデバイスが見つからなかった")
```
- 複数候補から選ぶときは、キャスト（`npc_spawner_device[Object]`）してから距離最小などで選ぶ。

### 2. タグは「抽象の親タグ → 場所ごとの子タグ」＋「役割の目印タグ」
- 例: `area_device_tag<abstract>` の下に `area_01_device_tag` … を作り、別軸の役割タグ `unload_role_device_tag` を併用。1 台に場所タグと役割タグを複数付け、検索側で `GetTags().Has[...]` で組み合わせる。Verse クラスの親は 1 つなので 2 軸目は別タグにする。
- 順番も `..._order_N_tag` でタグ化できる。`@editable` 配列を使わずレベル配置だけで構成を変えられ、MCP からも設定しやすい。
- タグ付与は MCP の `add_component(VerseTagMarkupComponent)` + `internalTags` で自動化できる。

### 3. 命名と置き場所で「Verse から使われている」ことを示す
- 例: `<共通接頭辞>_<種別>_<デバイス種類>_<用途>`（接頭辞は Verse 参照用と分かる固定文字列）。種別は Verse の取得方法で決める: `T`=タグで 1 台、`TG`=タグでグループ、`E`=`@editable`、`TE`=両方（片方外すともう片方が壊れる）、`V`=Verse 製デバイス、`N`=直接参照は無いが Verse の仕組みと組で動く。
- アウトライナーは `System/<機能>` フォルダに集める。参照方法を変えたら名前も変える。非デバイスのアクタには付けない。

### 4. 「必須エディタ設定の表」と読み取り専用の確認
- タグで取るデバイスごとに「確認対象 / 必須条件 / 不足時の挙動」の表を仕様に持つ（例: NPC スポナーの「ゲーム開始時に有効」OFF、DBNO の配置、Team Settings のタグ）。
- 確認スクリプト（読み取り専用）でタグ・クラス割当・受信者数を確認する。受信者 0 のタグは設定漏れ。
- 複製した仕組みは、`@editable` の参照先を一覧で照合する。

### 5. MCP でデバイスを置いて設定する手順
- `DeviceToolset.PlaceDevice` → 返った Actor に見本デバイスから写した設定を `set_device_values` → ラベル・フォルダ設定 → 値を読み戻して一致を確認。途中で失敗したら `remove_from_scene` で消してから再実行する。v44.00 ではツールセットの名前が入れ替わった（[ApiVersionMigration](ApiVersionMigration.md)）。

### 6. Verse からデバイス・プロップにタグを付け外しする（v43.00）
- v43.00 で `creative_device` / `creative_object` に `AddTag` / `ContainsTag` / `ContainsAnyTag` / `ContainsAllTags` / `RemoveTag` / `RemoveAllTags` / `RemoveAllTagsExcept` が入った。どれも説明どおりに動く（片側だけ確認（v43.00））。
- **実行中に付けたタグも `FindCreativeObjectsWithTag` で見つかる**。`RemoveTag` の後は見つからない。役割の目印（「使用中」「この区画の担当」など）を、配置を変えずに実行中に付け替えられる。
- `AddTag` は `tag_key` を返す。外すときはその key を `RemoveTag[Key]` に渡す（`<decides>`）。型でまとめて外すなら `RemoveAllTags[tag_type]`。

（型チェック済み・v44.00）

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Fortnite.com/Devices }

busy_device_tag := class(tag){}

busy_marker_device := class(creative_device):

    var BusyKey : ?tag_key = false

    # 使用中の目印を付ける。呼び出し側は戻り値を使わなくてよい（Key はこのデバイスが覚える）
    MarkBusy(Device:creative_device):void =
        set BusyKey = option{Device.AddTag(busy_device_tag{})}

    # 付けたときの Key を使って外す
    ClearBusy(Device:creative_device):void =
        if (Key := BusyKey?):
            if (Device.RemoveTag[Key]):
                set BusyKey = false
            else:
                Print("busy タグはもう無かった")
```
- `ContainsAllTags` は空配列で成功、`ContainsAnyTag` は空配列で失敗する（digest のコメント）。
- v43.00 時点で未検証: エディタで付けたタグ（VerseTagMarkup）を Verse の `RemoveTag` / `RemoveAllTags` で外せるか。

## アンチパターン
- `OnBeginSimulation` で一度だけ探して、失敗したら無言で機能停止。
- `OnBeginSimulation`（またはそこで始めたラウンド購読）から `@editable` のデバイスを呼ぶ（初期化前で失敗する。`OnSimulate` へ）。
- 「ビルドが通った」ことを配置・設定の正しさの根拠にする。
- 複製後に参照先を確認しない。

## v43 での変更
- 未検証（v43 以降で変わった可能性）: 「オプション型の `@editable` にデバイスを入れるとクラッシュ」「プレハブのインスタンス間で `@editable` を共有」「デバイスを貼り付けると参照を共有」が v43 で修正された（リリースノート）。component の `@editable` でデバイスを選べない・保存されない問題や、複製時の参照取り違えが解消しているか確認する。タグ方式自体は初期化待ちの面でも有効なので残す。

## 関連
- [DebugFeaturesAndPublishSafety](DebugFeaturesAndPublishSafety.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
