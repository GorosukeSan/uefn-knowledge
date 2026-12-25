# CommonUI: ゲームパッド対応の画面遷移と入力ルーティング（UE6）

> 要約: ゲームパッドで何も選ばれない、PIEのたびにエラーログが出る、といったCommonUIのはまり所と、最低限の準備を紹介します。
> 対象: UE6 開発版（main、2026-11）

## 何をするものか

CommonUIは、「Activatable Widget」の階層で入力・フォーカス・戻る操作を管理します。**Activatable Widget**（`UCommonActivatableWidget`）は画面やポップアップの単位で、アクティブになっている所だけが入力を受けます。

画面はスタックに積んだり、キューで順番に出したりできます。そして入力ルーターが、戻るボタンやショートカットを、いま前面にある画面に届けてくれます。

ほかに、入力の種類（キーボード・マウス / ゲームパッド / タッチ）の検出とアイコンの切り替え、ボタンとスタイル、使える操作を並べるアクションバーがあります。

プラグインは正式版ですが、デフォルトでは無効です（EnhancedInputに依存）。ただ、デフォルトで有効なSlateDebuggerが依存しているため、有効にしていないつもりでも読み込まれている場合があります。

## 使い方

### 最低限の準備

1. CommonUIを有効にします。
2. プロジェクト設定のGame Viewport Client Classを`CommonGameViewportClient`（か派生）にします。
3. Common Input Settingsの`InputData`に`UCommonUIInputData`派生（決定と戻るのアクション）を、`PlatformInput`にキーアイコンの`ControllerData`を設定します。
4. Enhanced Inputで動かすなら、`bEnableEnhancedInputSupport`をtrueにして再起動します。
5. HUDのルートになるActivatable Widget（`bAutoActivate`をtrue）に`UCommonActivatableWidgetStack`を置き、画面はそこへ追加します。

### メニューを開いて、閉じたら元に戻す（C++）

```cpp
TOptional<FUIInputConfig> UPauseMenu::GetDesiredInputConfig() const
{
    return FUIInputConfig(ECommonInputMode::Menu, EMouseCaptureMode::NoCapture);
}

UWidget* UPauseMenu::NativeGetDesiredFocusTarget() const
{
    return ResumeButton;
}

// 開く側
MenuStack->AddWidget<UPauseMenu>(PauseMenuClass);
```

ポーズメニューをスタックに積んで開く例です。`GetDesiredInputConfig`でUIだけの入力モードを指定して、フォーカスの行き先はResumeButtonにしています。

`bIsBackHandler`をtrueにしておくと、戻る操作で自分を非アクティブにします。スタックから外れて、前の入力設定に戻るというわけです。

### よく使う設定

| 項目 | デフォルト | 使い方 |
|---|---|---|
| `bAutoActivate` | false | 構築時にアクティブにする |
| `bIsBackHandler` | false | 戻る操作を受ける |
| `bIsModal` | false | 親の操作を止めるモーダル |
| `bAutoRestoreFocus` | false | 戻ったとき前のフォーカスを復元 |
| `InputMapping` | なし | アクティブな間だけEnhanced InputのIMCを足す（Enhanced Inputとの連携が有効なとき） |

`FUIInputConfig`のデフォルトは、UIのみ（Menu）です。

アクションバーに画面固有の操作を出したい場合は、`RegisterUIActionBinding`で登録して`UCommonBoundActionBar`を置きます。表示されるのは、アクティブな階層上の登録だけです。

### 入力の種類で表示を切り替える

`UCommonInputSubsystem`の`GetCurrentInputType`と`OnInputMethodChanged`を使います。短い時間に切り替わりすぎないように制限があり、デフォルトでは3秒に30回を超えると1秒のクールダウンが入ります。

### 調べる道具

ExperimentalのCommonUIToolset（エディタ専用）を有効にすると、MCPからPIE中のActivatable Widgetの階層・フォーカス・有効なバインドを読めます。イベントの記録や、画面に枠線を重ねる表示もあります。

コンソールでは`CommonUI.DumpActivatableTree`と`CommonUI.DumpInputConfig`です。

## 仕組み

ルーターは、ビューポートに出ているActivatable Widgetの中で、最も手前にあるものをルートにします。`bIsPersistent`がfalseの操作は、ルートから最も深いActivatable Widgetまでの経路上にあるものだけが反応します。

`GetDesiredInputConfig`を返す画面は、アクティブな間だけ入力モードが適用されます。返さない画面では、入力モードは変わりません。なお、ウィジェットコンポーネントの画面空間に置いた場合も、Activatable Widgetの階層のルートになります。

スタックの一番上の画面が非アクティブになると自動で取り除かれて、下の画面がアクティブになります。

ボタンのAcceptキーの扱いは`CommonButtonAcceptKeyHandling`で決まります。C++のデフォルトは`Ignore`です。一方、Blankテンプレートから新規作成したプロジェクトには`TriggerClick`が書かれます。移行したプロジェクトでは、挙動が違うことがあります。

## 落とし穴

ビューポートクライアントが未設定だと、「CommonGameViewportClientを使っていない」というエラーがPIEのたびに出ます。この状態ではUIの入力が正しく届きません。CVar `CommonUI.Debug.CheckGameViewportClientValid=0`でエラーを出ないようにしても直らないので、設定の方を直してください。

Activatable Widgetは、デフォルトでは非アクティブです。ビューポートに追加しただけではアクティブにならないので、`ActivateWidget`を呼ぶか、スタックに積みます。

`Menu`モード中は、ゲーム側の入力が止まります。操作が効かなくなったら入力設定を疑いましょう。

もし一時的に隠すつもりで`DeactivateWidget`を呼ぶと、スタックから外れてしまいます。`bIsModal`を子に付けると、親の操作がすべて止まります。

`GetDesiredFocusTarget`が無いと、ゲームパッドで何も選ばれません。また、多くの設定クラスはPythonから読めません。

## 関連

- [EnhancedInput](EnhancedInput.md)
- [MVVM](MVVM.md)
