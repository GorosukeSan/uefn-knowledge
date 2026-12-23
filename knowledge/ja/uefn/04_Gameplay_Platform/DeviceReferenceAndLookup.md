# Verse からクリエイティブデバイスを参照する方法と配置の管理

> 要約: Verseからデバイスがたまに取れない、ビルドは通るのに仕掛けが反応しない、というときのための参照と配置のまとめです。タグで探す書き方、リトライ、タグの付け外し、設定漏れの確認を紹介します。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（v43.00）が中心。節ごとの内訳は「確認したこと」

## デバイス参照でつまずく所

`OnBeginSimulation`がデバイスの初期化より先に走ると、DBNOデバイスなどが確率的に取れません。`@editable`で持ったデバイス参照も同じです。`OnBeginSimulation`から呼んだ`npc_spawner_device.SpawnAt`が、黙って失敗したこともあります。直接呼んでも、開始済みラウンドの購読で即時に呼んでも起きます。

Scene Graphのcomponentでは、`@editable`でレベルのデバイスを選べない、割り当てが保存されない、ということがありました。MCPで書けるデバイス参照も、非オプション型の`@editable`だけです。

仕組みを複製すると、`@editable`が複製元のデバイスを指したまま残ることがあります。実際に3か所すべてが同じカメラを書き換えていて、最後の1か所だけが有効でした。

そして、Verseのビルドが通っても、配置漏れ・タグ漏れ・設定違いは検出されません。タグ0件のentityには、イベントが届かないままになります。

## 直し方

### 0. デバイスを使う起点は`OnSimulate`に置く

`@editable`の参照でもタグで探したデバイスでも、最初に呼ぶ処理は`OnSimulate`に置いてください。`Disable`、`SpawnAt`、イベントのSubscribe、ラウンド購読の開始などです。`OnBeginSimulation`の時点では、デバイス側の準備が終わっていないことがあります。

特にラウンド購読は注意が必要です。`SubscribeRoundStarted`は、開始済みならすぐに実行されます。`OnBeginSimulation`で購読すると、デバイスが未初期化のままコールバックが走ってしまいます。

### 1. タグ検索＋短い間隔のリトライ（suspendsの中で）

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

`tag`から派生した空のクラスをタグにして、`FindCreativeObjectsWithTag`で探します。見つからなければ0.1秒間隔で最大2秒までリトライする、拡張関数にしています。待つ処理は`OnSimulate`などsuspendsの中に置き、成功してからSubscribeします。

時間切れのときは、タグ名入りのPrintを1回だけ出します。何が見つからなかったのかがすぐわかります。

1台であるべきデバイスは、先頭を取ります。同じタグが2台あるとどちらが取れるか不定なので、1台でなければエラーにして開始しないようにしましょう。

もし複数の候補から選ぶ場合は、`npc_spawner_device[Object]`のようにキャストしてから、距離が最小のモノなどを選びます。

### 2. タグは「抽象の親タグ → 場所ごとの子タグ」＋「役割の目印タグ」

例えば`area_device_tag<abstract>`の下に、`area_01_device_tag`のような場所ごとのタグを作ります。それとは別の軸で、`unload_role_device_tag`のような役割タグも用意します。

1台に場所タグと役割タグを両方付けて、検索側で`GetTags().Has[...]`を使って組み合わせます。Verseのクラスの親は1つだけなので、2つ目の軸は別のタグにするというわけです。

順番も`..._order_N_tag`のようにタグにできます。`@editable`の配列を使わずにレベルの配置だけで構成を変えられ、MCPからも設定しやすいです。タグの付与は、MCPの`add_component(VerseTagMarkupComponent)`と`internalTags`で自動化できます。

### 3. 命名と置き場所で「Verseから使われている」ことを示す

デバイスの名前は、`<共通接頭辞>_<種別>_<デバイス種類>_<用途>`のようにすると見分けやすいです。接頭辞はVerse参照用とわかる固定の文字列にします。種別はVerseの取得方法で決めます。

| 種別 | 意味 |
|---|---|
| `T` | タグで1台を取る |
| `TG` | タグでグループを取る |
| `E` | `@editable` |
| `TE` | タグと`@editable`の両方。片方を外すともう片方が壊れる |
| `V` | Verse製デバイス |
| `N` | 直接の参照は無いが、Verseの仕組みと組で動く |

アウトライナーでは`System/<機能>`フォルダに集めます。参照方法を変えたら名前も変えましょう。デバイスではないアクタには付けません。

### 4. 「必須エディタ設定の表」と読み取り専用の確認

タグで取るデバイスごとに、「確認対象 / 必須条件 / 不足時の挙動」の表を仕様に持っておきます。NPCスポナーの「ゲーム開始時に有効」OFF、DBNOの配置、Team Settingsのタグなどです。

あわせて、読み取り専用の確認スクリプトで、タグ・クラス割当・受信者数を確認します。受信者が0のタグは設定漏れです。

仕組みを複製したときは、`@editable`の参照先を一覧で照合してください。

### 5. MCPでデバイスを置いて設定する手順

1. `DeviceToolset.PlaceDevice`でデバイスを置く。
2. 返ったActorに、見本デバイスから写した設定を`set_device_values`で入れる。
3. ラベルとフォルダを設定する。
4. 値を読み戻して、一致を確認する。

途中で失敗した場合は、`remove_from_scene`で消してから再実行します。v44.00ではツールセットの名前が入れ替わっています（[ApiVersionMigration](ApiVersionMigration.md)）。

### 6. Verseからデバイス・プロップにタグを付け外しする（v43.00）

`creative_device`と`creative_object`では、`AddTag` / `ContainsTag` / `ContainsAnyTag` / `ContainsAllTags` / `RemoveTag` / `RemoveAllTags` / `RemoveAllTagsExcept`が使えます。どれも説明どおりに動きます。

実行中に付けたタグも、**`FindCreativeObjectsWithTag`で見つかります**。`RemoveTag`した後は見つかりません。「使用中」「この区画の担当」のような目印を、配置を変えずに付け替えられます。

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

`AddTag`は`tag_key`を返します。外すときは、そのkeyを`RemoveTag[Key]`に渡してあげます。`RemoveTag`は`<decides>`です。型でまとめて外したい場合は、`RemoveAllTags[tag_type]`を使います。

ちなみに、`ContainsAllTags`は空配列で成功し、`ContainsAnyTag`は空配列で失敗します。

エディタで付けたタグ（VerseTagMarkup）を、Verseの`RemoveTag`や`RemoveAllTags`で外せるかは、まだ確認していません。

## やってしまいがちなこと

`OnBeginSimulation`で一度だけ探すと、失敗したときに無言で機能が止まります。そこや、そこで始めたラウンド購読から`@editable`のデバイスを呼ぶと、初期化前で失敗するので、`OnSimulate`へ移してください。

「ビルドが通った」ことは、配置や設定が正しい根拠になりません。仕組みを複製した後は、参照先の確認も忘れないようにしましょう。

## v43での変更

次の3つは、v43で修正されたとされています。

- オプション型の`@editable`にデバイスを入れるとクラッシュする
- プレハブのインスタンス間で`@editable`が共有される
- デバイスを貼り付けると参照が共有される

ただし、UEFNではまだ確認していません。componentの`@editable`でデバイスを選べない・保存されない問題や、複製時の参照の取り違えが直っているかは確認してください。タグで探す方式は初期化待ちの面でも有効なので、引き続きオススメです。

## 確認したこと
- 片側だけ確認（v43.00）: `OnBeginSimulation`（直接、または開始済みラウンドの購読）から呼んだ`SpawnAt`が、黙って失敗すること。
- 片側だけ確認（v43.00）: タグを付け外しする関数が説明どおりに動くこと、実行中に付けたタグが`FindCreativeObjectsWithTag`で見つかること。
- digestのコメント: `ContainsAllTags`と`ContainsAnyTag`の、空配列のときの結果。
- 未検証: エディタで付けたタグを、Verseの`RemoveTag` / `RemoveAllTags`で外せるか。
- 未検証（リリースノート）: v43で修正されたとされる`@editable`まわりの3つの問題。v43以降で挙動が変わった可能性があります。

## 関連
- [DebugFeaturesAndPublishSafety](DebugFeaturesAndPublishSafety.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
