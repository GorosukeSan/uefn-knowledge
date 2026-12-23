# MVVM (UMG Viewmodel): keep UI values in sync with bindings

> Summary: UE6's UMG Viewmodel plugin (ModelViewViewModel) connects ViewModel values to widgets through bindings. Typical traps: forgetting FieldNotify gives a single update only, and a binding with `bEnabled=false` still runs.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
- A **ViewModel** (derived from `UMVVMViewModelBase`) holds values and announces changes of values marked FieldNotify.
- The **View** (`UMVVMView`, attached to each UserWidget) receives the notification and runs the bindings and conditions.
- Bindings are made in the View Bindings panel of a Widget Blueprint. The compiled result is shared by all instances.
- The plugin is Beta and disabled by default. MetaSound, which is enabled by default, depends on it, so it was active without being listed in the project file (`Checked in the editor`).
- A binding source can be any class that implements `INotifyFieldValueChanged` (widgets excluded).

## How to use it
### 1. Create a ViewModel
- Blueprint: use `MVVMViewModelBase` as the parent and tick FieldNotify on the variables to announce. The variable's Set node notifies automatically.
- C++: add `ModelViewViewModel` and `FieldNotification` to Build.cs and use `UE_MVVM_SET_PROPERTY_VALUE` (assigns and notifies only when the value differs).

```cpp
// User-side example (unverified): a ViewModel for a health bar
UCLASS(BlueprintType)
class UHealthViewModel : public UMVVMViewModelBase
{
    GENERATED_BODY()
public:
    void SetCurrentHP(float Value)
    {
        if (UE_MVVM_SET_PROPERTY_VALUE(CurrentHP, Value))
        {
            // Getters are not re-evaluated automatically, so announce it yourself
            UE_MVVM_BROADCAST_FIELD_VALUE_CHANGED(GetPercent);
        }
    }

    UFUNCTION(BlueprintPure, FieldNotify)
    float GetPercent() const { return CurrentHP / 100.f; }

private:
    UPROPERTY(BlueprintReadOnly, FieldNotify, meta = (AllowPrivateAccess))
    float CurrentHP = 100.f;
};
```

A function can be a binding source if it is const, takes no arguments and returns a value. It can be a destination if it is neither const nor Pure and takes one argument.

### 2. Add the ViewModel to a widget and choose how it arrives
Add it in the Viewmodels panel and pick a Creation Type.

| Creation Type | When |
|---|---|
| Manual | Pass it from code at runtime with `SetViewModel` |
| CreateInstance | A new VM per widget. Recreating the widget loses the state |
| GlobalViewModelCollection | Several widgets share one VM. It lives per GameInstance and survives level travel |
| Context | Parent and child widgets share one VM |

To replace a non-Manual VM later, enable "Create Public Setter". At runtime use `SetViewModel(Name, VM)` on the View, or the generated `Set<VM name>`.

### 3. Create bindings
| Mode | Direction | Note |
|---|---|---|
| OneTimeToDestination | VM to widget | Only at initialization and when the VM is set again |
| OneWayToDestination (default) | VM to widget | Runs on every notification |
| TwoWay | Both | Conversion functions are not allowed |
| OneWayToSource | Widget to VM | Does not run at initialization |

When types differ, use a conversion function. Inside the Widget Blueprint it must be **Pure and Const**; outside, a static Pure function of a `BlueprintFunctionLibrary`. It appears in the list only after the Blueprint is compiled. Numeric pairs (float and double, integers) and `FLinearColor` and `FSlateColor` connect without one.

Delegates such as a button's OnClicked can be wired to VM functions with event bindings. Condition bindings call a function based on a comparison (equal, greater than, in range and so on).

### 4. Execution timing
| Mode | Behaviour |
|---|---|
| Immediate | Runs as soon as the value changes |
| Delayed | Runs in a batch at the end of the frame |
| Tick | Runs every frame regardless of changes |
| Auto (default) | Delayed for bindings fed by several values, Immediate otherwise |

The default comes from the CVar `MVVM.DefaultExecutionMode` (read-only; changing it needs a restart). Each binding can override it.

### 5. Show an array as a list
For a ListView, add the item VM to the entry widget as Manual, pick that class in the ListView's Viewmodel extension on the parent, and bind the VM array to `SetListItems`. When you add or remove array elements, notify yourself.

### 6. Build from Python and AI tools
- MVVMToolset (Experimental, editor only, disabled by default) lets AI tools and Python create VMs, add FieldNotify variables, and create bindings, events and conditions. Most write operations are unavailable during PIE.
- Plain Python can also do this (`Checked in the editor`): create a VM Blueprint, `MVVMEditorSubsystem.add_view_model` (Creation Type becomes Manual), add bindings, and `set_view_model` during PIE.
- Plain Python cannot set FieldNotify on a Blueprint variable (use MVVMToolset's `add_view_model_property`).

## How it works
A setter announces "this value changed", and the View runs the bindings and conditions tied to the field it subscribed to. A long path such as `A.B.Value` is re-evaluated when an object in the middle is replaced.

Behaviour observed in PIE (`Checked in the editor`):
- `SetViewModel` runs all bindings of that VM immediately.
- A variable without FieldNotify does not arrive even if you broadcast it. `ExecuteViewModelBindings`, which reruns all bindings, does apply it.
- Python's `set_editor_property` does not notify. Call `broadcast_field_value_changed` yourself.
- Binding an int to Text added a conversion function automatically (when created through MVVMToolset).

## Pitfalls
- **Missing FieldNotify**: it compiles with only an Info message, and the value updates once.
- **Getters are not re-evaluated automatically**: notify the getter's name from the setter of the underlying value.
- **Setting the same instance again does not run bindings** (`Checked in the editor`). When reusing widgets, call `ExecuteViewModelBindings`.
- **`bEnabled=false` bindings still run** (`Checked in the editor`). Use `bCompile=false` to stop one.
- `SetViewModel` fails when the VM is not Manual and "Create Public Setter" is off.
- `SetViewModelByClass` fails when two VMs share the type.
- A global VM is found only when both class and name match exactly. Adding the same key does not replace it; remove first.
- Delayed and Auto apply at the end of the frame, so code that assumes the value is already applied in the same frame can fail.
- Notifications arriving during initialization are dropped (with a warning).
- Writing to PIE objects from Python during PIE can crash the editor when PIE ends. Call `unreal.ToolsetTestLibrary.reset_transaction_buffer()` before stopping (`Checked in the editor`).

For debugging, use the CVars `MVVM.LogViewCompiledResult` and `MVVM.LogInvalidBindingVerbose`, and the debugger that inspects live Views.

## Related
- [CommonUI](CommonUI.md)
- [StateTree](StateTree.md)
