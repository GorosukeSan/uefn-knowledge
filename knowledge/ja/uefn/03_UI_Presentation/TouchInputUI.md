# タッチ端末向けの UI・入力

> 要約: モバイル（タッチ）でキー前提の UI が壊れる・押せない・始められないときの設計。タッチ判定（`PreferredInputMethod` と `AvailableInputDevices`）、タッチボタンから Verse へ押下を届ける方法、案内文の書き方、標準のインタラクト表示との関係、「E キー」の受け方 2 系統。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言）と片側だけ確認の組み合わせ。未検証が 1 点（タッチ対応の Switch で `Touch` が true になるか）。各項目に印を付けた

## 問題 / 背景
- Fortnite のスマホ操作には、インタラクトの常設ボタンが無い。ActionWidget（キーの絵）はタッチ端末では出ない（[ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)）。
- 標準のタッチ UI（インタラクトのボタン）は「インタラクトできる物を見ているとき」にしか出ない。

## 解決策

### 1. タッチかどうかの判定は「何を知りたいか」で選ぶ（digest の宣言）
- 資料には「`PreferredInputMethod` を使う」「`AvailableInputDevices.Touch` を使う」の 2 つの見方があったが、事実としては食い違っておらず、知りたいことが違っていた。digest（v44.00）の説明: `PreferredInputMethod` は「キーボード/マウス・パッド・タッチを切り替えると更新される、いま優先の入力方法」。`available_input_devices` は「機器の接続・切断で実行中に更新される。**`Touch` はプラットフォームの能力で、セッション中は変わらない。デスクトップでは `Keyboard` と `Mouse` はプラットフォームの能力を返し、常に true**」。

| 知りたいこと | 使う物 | 根拠 |
|---|---|---|
| 今どの入力で操作しているか（HUD の配置、ボタンの要不要） | `GetPlayerInput[Player].PreferredInputMethod`（`/Verse.org/Input` の `input_method`: KeyboardAndMouse / Gamepad / Touch）。変更通知が無いので周期で読む | digest の宣言 |
| 端末がタッチ対応か（セッション中は変わらない能力） | `player_input.AvailableInputDevices.Touch` | digest の宣言 |

- 未検証: Switch など、タッチと別の入力を持つ機種で `Touch` が true になるか。digest にも手元の記録にも根拠が無い推測で、実機では確かめていない。確かめるまでは、タッチ対応かどうかで UI を出し分けるときは「Switch でも true になる場合」を想定しておく。
- 片側だけ確認（digest とコードの読み取りまで。実機は未確認）: Switch は Joy-Con / プロコンなので `PreferredInputMethod` では Gamepad 扱いになり、モバイルでもコントローラー接続時は HUD がパッド配置になる。
- デスクトップでは Keyboard / Mouse が常に true なので、「キーボードがつながっているか」の判定には使えない（digest の宣言）。
- 共通: `PreferredInputMethod` の**変更通知イベントは v44.00 時点の digest に無い**。表示する瞬間に 1 回読むか、周期で読む（Verse の `Sleep` ループで 0.25 秒など）。「依頼が変わるときだけ読み直す」設計だと、途中でタッチ ⇔ パッドを切り替えても追従しない。
- UMG だけで入力方法を判定する部品は v44.00 時点では無い → Verse で判定し、Verse フィールド（logic）で WBP の Visibility に渡す。
- 描画系の判定（FeatureLevelSwitch、Niagara 品質）は、Switch がモバイル側に入るおそれがあるので入力方法の代わりに使わない。
- 標準 HUD の位置は Verse から取れない。`PreferredInputMethod` ごとに画面割合を仮置きして実機で調整する（仮置き値であることを記録に書く）。

#### 1 回だけ読む場合と、周期で読む場合
- 1 回だけ読む: 画面を出す瞬間に決めて、その画面が出ている間は変えない（`ShowOnce`）。入力方法の切り替えには追従しない。
- 周期で読む: `Sleep` ループで読み、変わったときだけ UI を更新する（`WatchInput`）。`Player.IsActive[]` が失敗したら（プレイヤーが抜けたら）終える。呼び出し元は `OnBegin` の `spawn`。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Input }

# タッチで操作しているかを読む例
touch_ui_device<public> := class(creative_device):

    # 今優先の入力方法がタッチなら成功。取れないとき（Player が抜けた等）は失敗
    IsTouch(Player:player)<transacts><decides>:void =
        Input := GetPlayerInput[Player]
        Input.PreferredInputMethod = input_method.Touch

    # 1 回だけ読む: 表示する瞬間に判定して、その表示の間は変えない
    ShowOnce(Player:player):void =
        if (IsTouch[Player]):
            Print("touch layout")
        else:
            Print("default layout")

    # 周期で読む: 変わったときだけ UI を更新する。Player が抜けたら終わる
    WatchInput(Player:player)<suspends>:void =
        var WasTouch:logic = logic{IsTouch[Player]}
        loop:
            Sleep(0.25)
            if (not Player.IsActive[]):
                return
            NowTouch := logic{IsTouch[Player]}
            if (NowTouch <> WasTouch):
                set WasTouch = NowTouch
                Print("input method changed")   # ここで UI を更新する

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            ShowOnce(Player)
            spawn{WatchInput(Player)}
```

### 2. タッチボタンから押下を Verse に届ける（片側だけ確認: 実装の読み取りまで。実機は未確認）
- WBP の CustomButton の Triggering Input Action に `IA_CustomHotbarSlot2` / `3` 等を入れて押下を Verse に届け、HotbarMapping を人ごとに数えて付け外しする（二重付与・解除漏れの防止）。ボタンごとに Slot を分ける。Triggering Input Action が空のボタンは、タッチで届かないおそれがある。
- 複数の HUD が同時に表示されても、先に閉じた画面が他のタップを止めないよう、HotbarMapping は人ごとの参照数で付け外す。
- ノッチ対策は、タッチ時だけ余白を広げた複製ウィジェットを出す。

### 3. 案内の文言はタッチ用に別にする（片側だけ確認: コード・翻訳データの読み取りまで）
- ActionWidget（キーの絵）と枠画像を Visibility バインドで隠すのは前提。文言が「キーで拍手」のようにキー前提だと、絵だけ消えて頭の欠けた文が出る。文は別キーで持つ（例: "Tap to clap!"）。
- インタラクトの常設ボタンが無いので、案内の札自体を透明ボタンで覆ってタップ領域にする。ただし「タップで〜」だけでは札が押せることが伝わらないので、場所まで書く案を採った。
- **位置を文・コメントに書かない**。「左上の READY」と書いた文は、ボタンを右上へ動かしたとき複数のファイルのコメントと message に残った。

### 4. 標準のインタラクト表示で始める（スマホで始められない問題）（片側だけ確認: 設計まで。届く距離は未測定）
- 範囲内でどこを向いても E で始める独自入力は、スマホで始められなかった。標準表示は `basic_interactable_component` 派生の見えない箱（`SM_VolumeBox`）を実行時に作り、`SetPresentableToPlayers` で見せる相手を絞る（レベル配置 entity には効かない）。
- 箱が大きいとカメラが箱の中に入って表示が出ないので、一回りずつ大きい箱を重ねる。届く距離は公開資料になく測れていない。
- 標準表示に寄せるか、専用の参加ボタンにするかは、作り込み量とのトレードオフ。標準表示の方式は後に撤去し、スマホでは丸い参加ボタンとエリアのキーを使う方式に変えた例がある。

### 5. 「E キー」の受け方が 2 系統ある（片側だけ確認: コードとデバイス設定の突き合わせ）
- ActionWidget の絵は `IA_Interact` だが、入力トリガーデバイスの「クリエイティブ入力 カスタム 6（インタラクト）」は別アクションで、ユーザーのキー設定で標準のキーと違うことがある。入力トリガーの「標準アクション」で選べるのは射撃・照準・しゃがむ・ダッシュ・ジャンプだけ。
- Verse の `(/Fortnite.com/Input:)Character` にある入力: Reload / WeaponPrimary / WeaponSecondary / Crouch / Sprint / Jump / Interact / Move（v44.00 の digest。Interact・InteractMapping・Move に `@experimental` は付いていない）。カスタム 6 を `Character.Interact` の購読に置き換えると、案内の絵と一致する。
- ただし Enhanced Input 版は「入力の消費」ができず、持ったアイテムの使用・照準も同時に出る。消費が要る所は置き換えない。
- 開くキーの入力アクションが MCP から書き換えられない入力一覧にあった場合は、キー側のコンポーネントが別のアクション（例: 右クリック `IA_WeaponSecondary`）への差し替えを依頼する形にする。右クリックが他機能とぶつかる範囲では開かない条件を付ける。

### 版による違い
- v43.12 まで: digest の `available_input_devices` の説明は「`Keyboard` と `Mouse` はエンジンが 1 つの能力としてまとめているので常に同じ値」だった（デスクトップで常に true とは書かれていなかった）。

## アンチパターン
- キーの絵を隠すだけで文言をそのままにする。
- 文・コメントにボタンの位置を書く。
- 入力方式を 1 回だけ読んで固定する（途中の切り替えに追従したいとき）。
- `AvailableInputDevices.Touch` で出し分けて、タッチ対応の端末をパッドで遊ぶ人にタッチ用 UI を出す（`Touch` はプラットフォームの能力。digest（v44.00））。
- `AvailableInputDevices.Keyboard` / `Mouse` で PC のキーボード有無を判定する（デスクトップでは常に true。digest（v44.00））。

## 関連
- [ActionWidgetKeyIcons](ActionWidgetKeyIcons.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [GamepadFocusNavigation](GamepadFocusNavigation.md)
