# `dataNewrelicNrqlAlertConditionTemplate` Submodule <a name="`dataNewrelicNrqlAlertConditionTemplate` Submodule" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataNewrelicNrqlAlertConditionTemplate <a name="DataNewrelicNrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate"></a>

- *Implements:* Constructs.IConstruct, Constructs.IDependable, Io.Cdktn.ITerraformResource, Io.Cdktn.ITerraformDependable, Io.Cdktn.ITerraformAddressable, Io.Cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template | newrelic_nrql_alert_condition_template}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

new DataNewrelicNrqlAlertConditionTemplate(Construct Scope, string Id, DataNewrelicNrqlAlertConditionTemplateConfig Config);
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope">Scope</a></code> | <code>Constructs.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id">Id</a></code> | <code>string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config">Config</a></code> | <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig">DataNewrelicNrqlAlertConditionTemplateConfig</a></code> | *No description.* |

---

##### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id"></a>

- *Type:* string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `Config`<sup>Required</sup> <a name="Config" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config"></a>

- *Type:* <a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig">DataNewrelicNrqlAlertConditionTemplateConfig</a>

---

#### Methods <a name="Methods" id="Methods"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString">ToString</a></code> | Returns a string representation of this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with">With</a></code> | Applies one or more mixins to this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride">AddOverride</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId">OverrideLogicalId</a></code> | Overrides the auto-generated logical ID with a specific ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId">ResetOverrideLogicalId</a></code> | Resets a previously passed logical Id to use the auto-generated logical id again. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform">ToHclTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata">ToMetadata</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform">ToTerraform</a></code> | Adds this resource to the terraform JSON output. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn">AddDependsOn</a></code> | Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute">GetAnyMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute">GetBooleanAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute">GetBooleanMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute">GetListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute">GetNumberAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute">GetNumberListAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute">GetNumberMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute">GetStringAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute">GetStringMapAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn">InstanceFqn</a></code> | Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute">InterpolationForAttribute</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId">ResetAccountId</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId">ResetId</a></code> | *No description.* |

---

##### `ToString` <a name="ToString" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toString"></a>

```csharp
private string ToString()
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with"></a>

```csharp
private IConstruct With(params IMixin[] Mixins)
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `Mixins`<sup>Required</sup> <a name="Mixins" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with.parameter.mixins"></a>

- *Type:* params Constructs.IMixin[]

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride"></a>

```csharp
private void AddOverride(string Path, object Value)
```

###### `Path`<sup>Required</sup> <a name="Path" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.path"></a>

- *Type:* string

---

###### `Value`<sup>Required</sup> <a name="Value" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.value"></a>

- *Type:* object

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId"></a>

```csharp
private void OverrideLogicalId(string NewLogicalId)
```

Overrides the auto-generated logical ID with a specific ID.

###### `NewLogicalId`<sup>Required</sup> <a name="NewLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId"></a>

```csharp
private void ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform"></a>

```csharp
private object ToHclTerraform()
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata"></a>

```csharp
private object ToMetadata()
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform"></a>

```csharp
private object ToTerraform()
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn"></a>

```csharp
private void AddDependsOn(ITerraformDependable Dependency)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `Dependency`<sup>Required</sup> <a name="Dependency" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn.parameter.dependency"></a>

- *Type:* Io.Cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, object> GetAnyMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute"></a>

```csharp
private IResolvable GetBooleanAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, bool> GetBooleanMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute"></a>

```csharp
private string[] GetListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute"></a>

```csharp
private double GetNumberAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute"></a>

```csharp
private double[] GetNumberListAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, double> GetNumberMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute"></a>

```csharp
private string GetStringAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute"></a>

```csharp
private System.Collections.Generic.IDictionary<string, string> GetStringMapAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn"></a>

```csharp
private string InstanceFqn(string|double Key)
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn.parameter.key"></a>

- *Type:* string|double

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute"></a>

```csharp
private IResolvable InterpolationForAttribute(string TerraformAttribute)
```

###### `TerraformAttribute`<sup>Required</sup> <a name="TerraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* string

---

##### `ResetAccountId` <a name="ResetAccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId"></a>

```csharp
private void ResetAccountId()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId"></a>

```csharp
private void ResetId()
```

#### Static Functions <a name="Static Functions" id="Static Functions"></a>

| **Name** | **Description** |
| --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct">IsConstruct</a></code> | Checks if `x` is a construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement">IsTerraformElement</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource">IsTerraformDataSource</a></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport">GenerateConfigForImport</a></code> | Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>". |

---

##### `IsConstruct` <a name="IsConstruct" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

DataNewrelicNrqlAlertConditionTemplate.IsConstruct(object X);
```

Checks if `x` is a construct.

Use this method instead of `instanceof` to properly detect `Construct`
instances, even when the construct library is symlinked.

Explanation: in JavaScript, multiple copies of the `constructs` library on
disk are seen as independent, completely different libraries. As a
consequence, the class `Construct` in each copy of the `constructs` library
is seen as a different class, and an instance of one class will not test as
`instanceof` the other class. `npm install` will not create installations
like this, but users may manually symlink construct libraries together or
use a monorepo tool: in those cases, multiple copies of the `constructs`
library can be accidentally installed, and `instanceof` will behave
unpredictably. It is safest to avoid using `instanceof`, and using
this type-testing method instead.

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct.parameter.x"></a>

- *Type:* object

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

DataNewrelicNrqlAlertConditionTemplate.IsTerraformElement(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement.parameter.x"></a>

- *Type:* object

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

DataNewrelicNrqlAlertConditionTemplate.IsTerraformDataSource(object X);
```

###### `X`<sup>Required</sup> <a name="X" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource.parameter.x"></a>

- *Type:* object

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

DataNewrelicNrqlAlertConditionTemplate.GenerateConfigForImport(Construct Scope, string ImportToId, string ImportFromId, TerraformProvider Provider = null);
```

Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>".

###### `Scope`<sup>Required</sup> <a name="Scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.scope"></a>

- *Type:* Constructs.Construct

The scope in which to define this construct.

---

###### `ImportToId`<sup>Required</sup> <a name="ImportToId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importToId"></a>

- *Type:* string

The construct id used in the generated config for the DataNewrelicNrqlAlertConditionTemplate to import.

---

###### `ImportFromId`<sup>Required</sup> <a name="ImportFromId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importFromId"></a>

- *Type:* string

The id of the existing DataNewrelicNrqlAlertConditionTemplate that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#import | import section} in the documentation of this resource for the id to use

---

###### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.provider"></a>

- *Type:* Io.Cdktn.TerraformProvider

? Optional instance of the provider where the DataNewrelicNrqlAlertConditionTemplate to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node">Node</a></code> | <code>Constructs.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack">CdktfStack</a></code> | <code>Io.Cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn">Fqn</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>System.Collections.Generic.IDictionary<string, object></code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType">TerraformResourceType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>Io.Cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn">DependsOn</a></code> | <code>string[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name">Name</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version">Version</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput">AccountIdInput</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput">EntityDomainInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput">EntityTypeInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput">IdInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput">KeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput">StandardKeyInput</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId">AccountId</a></code> | <code>double</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain">EntityDomain</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType">EntityType</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id">Id</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key">Key</a></code> | <code>string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey">StandardKey</a></code> | <code>string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node"></a>

```csharp
public Node Node { get; }
```

- *Type:* Constructs.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack"></a>

```csharp
public TerraformStack CdktfStack { get; }
```

- *Type:* Io.Cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn"></a>

```csharp
public string Fqn { get; }
```

- *Type:* string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId"></a>

```csharp
public string FriendlyUniqueId { get; }
```

- *Type:* string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments"></a>

```csharp
public System.Collections.Generic.IDictionary<string, object> TerraformMetaArguments { get; }
```

- *Type:* System.Collections.Generic.IDictionary<string, object>

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType"></a>

```csharp
public string TerraformResourceType { get; }
```

- *Type:* string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata"></a>

```csharp
public TerraformProviderGeneratorMetadata TerraformGeneratorMetadata { get; }
```

- *Type:* Io.Cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count"></a>

```csharp
public double|TerraformCount Count { get; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn"></a>

```csharp
public string[] DependsOn { get; }
```

- *Type:* string[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider"></a>

```csharp
public TerraformProvider Provider { get; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name"></a>

```csharp
public string Name { get; }
```

- *Type:* string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version"></a>

```csharp
public double Version { get; }
```

- *Type:* double

---

##### `AccountIdInput`<sup>Optional</sup> <a name="AccountIdInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput"></a>

```csharp
public double AccountIdInput { get; }
```

- *Type:* double

---

##### `EntityDomainInput`<sup>Optional</sup> <a name="EntityDomainInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput"></a>

```csharp
public string EntityDomainInput { get; }
```

- *Type:* string

---

##### `EntityTypeInput`<sup>Optional</sup> <a name="EntityTypeInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput"></a>

```csharp
public string EntityTypeInput { get; }
```

- *Type:* string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput"></a>

```csharp
public string IdInput { get; }
```

- *Type:* string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput"></a>

```csharp
public string KeyInput { get; }
```

- *Type:* string

---

##### `StandardKeyInput`<sup>Optional</sup> <a name="StandardKeyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput"></a>

```csharp
public string StandardKeyInput { get; }
```

- *Type:* string

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId"></a>

```csharp
public double AccountId { get; }
```

- *Type:* double

---

##### `EntityDomain`<sup>Required</sup> <a name="EntityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain"></a>

```csharp
public string EntityDomain { get; }
```

- *Type:* string

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType"></a>

```csharp
public string EntityType { get; }
```

- *Type:* string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id"></a>

```csharp
public string Id { get; }
```

- *Type:* string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key"></a>

```csharp
public string Key { get; }
```

- *Type:* string

---

##### `StandardKey`<sup>Required</sup> <a name="StandardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey"></a>

```csharp
public string StandardKey { get; }
```

- *Type:* string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType">TfResourceType</a></code> | <code>string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType"></a>

```csharp
public string TfResourceType { get; }
```

- *Type:* string

---

## Structs <a name="Structs" id="Structs"></a>

### DataNewrelicNrqlAlertConditionTemplateConfig <a name="DataNewrelicNrqlAlertConditionTemplateConfig" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.Initializer"></a>

```csharp
using Io.Cdktn.Providers.Newrelic;

new DataNewrelicNrqlAlertConditionTemplateConfig {
    SSHProvisionerConnection|WinrmProvisionerConnection Connection = null,
    double|TerraformCount Count = null,
    ITerraformDependable[] DependsOn = null,
    ITerraformIterator ForEach = null,
    TerraformResourceLifecycle Lifecycle = null,
    TerraformProvider Provider = null,
    (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners = null,
    string EntityDomain,
    string EntityType,
    string Key,
    string StandardKey,
    double AccountId = null,
    string Id = null
};
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection">Connection</a></code> | <code>Io.Cdktn.SSHProvisionerConnection\|Io.Cdktn.WinrmProvisionerConnection</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count">Count</a></code> | <code>double\|Io.Cdktn.TerraformCount</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn">DependsOn</a></code> | <code>Io.Cdktn.ITerraformDependable[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach">ForEach</a></code> | <code>Io.Cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle">Lifecycle</a></code> | <code>Io.Cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider">Provider</a></code> | <code>Io.Cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners">Provisioners</a></code> | <code>Io.Cdktn.FileProvisioner\|Io.Cdktn.LocalExecProvisioner\|Io.Cdktn.RemoteExecProvisioner[]</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain">EntityDomain</a></code> | <code>string</code> | The domain of the entities the standard applies to, e.g. `INFRA`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType">EntityType</a></code> | <code>string</code> | The type of the entities the standard applies to, e.g. `HOST`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key">Key</a></code> | <code>string</code> | The template's key, unique within the standard, e.g. `infrastructure_agent`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey">StandardKey</a></code> | <code>string</code> | The standard's key, unique within the entity type, e.g. `cpu_usage`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId">AccountId</a></code> | <code>double</code> | The New Relic account ID to read the standard in. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id">Id</a></code> | <code>string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id \| DataNewrelicNrqlAlertConditionTemplate#id}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection"></a>

```csharp
public SSHProvisionerConnection|WinrmProvisionerConnection Connection { get; set; }
```

- *Type:* Io.Cdktn.SSHProvisionerConnection|Io.Cdktn.WinrmProvisionerConnection

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count"></a>

```csharp
public double|TerraformCount Count { get; set; }
```

- *Type:* double|Io.Cdktn.TerraformCount

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn"></a>

```csharp
public ITerraformDependable[] DependsOn { get; set; }
```

- *Type:* Io.Cdktn.ITerraformDependable[]

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach"></a>

```csharp
public ITerraformIterator ForEach { get; set; }
```

- *Type:* Io.Cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle"></a>

```csharp
public TerraformResourceLifecycle Lifecycle { get; set; }
```

- *Type:* Io.Cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider"></a>

```csharp
public TerraformProvider Provider { get; set; }
```

- *Type:* Io.Cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners"></a>

```csharp
public (FileProvisioner|LocalExecProvisioner|RemoteExecProvisioner)[] Provisioners { get; set; }
```

- *Type:* Io.Cdktn.FileProvisioner|Io.Cdktn.LocalExecProvisioner|Io.Cdktn.RemoteExecProvisioner[]

---

##### `EntityDomain`<sup>Required</sup> <a name="EntityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain"></a>

```csharp
public string EntityDomain { get; set; }
```

- *Type:* string

The domain of the entities the standard applies to, e.g. `INFRA`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_domain | DataNewrelicNrqlAlertConditionTemplate#entity_domain}

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType"></a>

```csharp
public string EntityType { get; set; }
```

- *Type:* string

The type of the entities the standard applies to, e.g. `HOST`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_type | DataNewrelicNrqlAlertConditionTemplate#entity_type}

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key"></a>

```csharp
public string Key { get; set; }
```

- *Type:* string

The template's key, unique within the standard, e.g. `infrastructure_agent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#key | DataNewrelicNrqlAlertConditionTemplate#key}

---

##### `StandardKey`<sup>Required</sup> <a name="StandardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey"></a>

```csharp
public string StandardKey { get; set; }
```

- *Type:* string

The standard's key, unique within the entity type, e.g. `cpu_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#standard_key | DataNewrelicNrqlAlertConditionTemplate#standard_key}

---

##### `AccountId`<sup>Optional</sup> <a name="AccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId"></a>

```csharp
public double AccountId { get; set; }
```

- *Type:* double

The New Relic account ID to read the standard in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#account_id | DataNewrelicNrqlAlertConditionTemplate#account_id}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id"></a>

```csharp
public string Id { get; set; }
```

- *Type:* string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id | DataNewrelicNrqlAlertConditionTemplate#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



