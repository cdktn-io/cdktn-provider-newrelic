# `dataNewrelicNrqlAlertConditionTemplate` Submodule <a name="`dataNewrelicNrqlAlertConditionTemplate` Submodule" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate"></a>

## Constructs <a name="Constructs" id="Constructs"></a>

### DataNewrelicNrqlAlertConditionTemplate <a name="DataNewrelicNrqlAlertConditionTemplate" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate"></a>

- *Implements:* github.com/aws/constructs-go/constructs/v10.IConstruct, github.com/aws/constructs-go/constructs/v10.IDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformResource, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable, github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformAddressable, github.com/open-constructs/cdk-terrain-go/cdktn.IInterpolatingParent

Represents a {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template | newrelic_nrql_alert_condition_template}.

#### Initializers <a name="Initializers" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

datanewrelicnrqlalertconditiontemplate.NewDataNewrelicNrqlAlertConditionTemplate(scope Construct, id *string, config DataNewrelicNrqlAlertConditionTemplateConfig) DataNewrelicNrqlAlertConditionTemplate
```

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope">scope</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Construct</code> | The scope in which to define this construct. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id">id</a></code> | <code>*string</code> | The scoped construct ID. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config">config</a></code> | <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig">DataNewrelicNrqlAlertConditionTemplateConfig</a></code> | *No description.* |

---

##### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

##### `id`<sup>Required</sup> <a name="id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.id"></a>

- *Type:* *string

The scoped construct ID.

Must be unique amongst siblings in the same scope

---

##### `config`<sup>Required</sup> <a name="config" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.Initializer.parameter.config"></a>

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

```go
func ToString() *string
```

Returns a string representation of this construct.

##### `With` <a name="With" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with"></a>

```go
func With(mixins ...IMixin) IConstruct
```

Applies one or more mixins to this construct.

Mixins are applied in order. The list of constructs is captured at the
start of the call, so constructs added by a mixin will not be visited.
Use multiple `with()` calls if subsequent mixins should apply to added
constructs.

###### `mixins`<sup>Required</sup> <a name="mixins" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.with.parameter.mixins"></a>

- *Type:* ...github.com/aws/constructs-go/constructs/v10.IMixin

The mixins to apply.

---

##### `AddOverride` <a name="AddOverride" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride"></a>

```go
func AddOverride(path *string, value interface{})
```

###### `path`<sup>Required</sup> <a name="path" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.path"></a>

- *Type:* *string

---

###### `value`<sup>Required</sup> <a name="value" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addOverride.parameter.value"></a>

- *Type:* interface{}

---

##### `OverrideLogicalId` <a name="OverrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId"></a>

```go
func OverrideLogicalId(newLogicalId *string)
```

Overrides the auto-generated logical ID with a specific ID.

###### `newLogicalId`<sup>Required</sup> <a name="newLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.overrideLogicalId.parameter.newLogicalId"></a>

- *Type:* *string

The new logical ID to use for this stack element.

---

##### `ResetOverrideLogicalId` <a name="ResetOverrideLogicalId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetOverrideLogicalId"></a>

```go
func ResetOverrideLogicalId()
```

Resets a previously passed logical Id to use the auto-generated logical id again.

##### `ToHclTerraform` <a name="ToHclTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toHclTerraform"></a>

```go
func ToHclTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `ToMetadata` <a name="ToMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toMetadata"></a>

```go
func ToMetadata() interface{}
```

##### `ToTerraform` <a name="ToTerraform" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.toTerraform"></a>

```go
func ToTerraform() interface{}
```

Adds this resource to the terraform JSON output.

##### `AddDependsOn` <a name="AddDependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn"></a>

```go
func AddDependsOn(dependency ITerraformDependable)
```

Adds a dependency on another element, rendered in `depends_on` after the existing entries of `dependsOn`.

###### `dependency`<sup>Required</sup> <a name="dependency" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.addDependsOn.parameter.dependency"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `GetAnyMapAttribute` <a name="GetAnyMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute"></a>

```go
func GetAnyMapAttribute(terraformAttribute *string) *map[string]interface{}
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getAnyMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanAttribute` <a name="GetBooleanAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute"></a>

```go
func GetBooleanAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetBooleanMapAttribute` <a name="GetBooleanMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute"></a>

```go
func GetBooleanMapAttribute(terraformAttribute *string) *map[string]*bool
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getBooleanMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetListAttribute` <a name="GetListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute"></a>

```go
func GetListAttribute(terraformAttribute *string) *[]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberAttribute` <a name="GetNumberAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute"></a>

```go
func GetNumberAttribute(terraformAttribute *string) *f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberListAttribute` <a name="GetNumberListAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute"></a>

```go
func GetNumberListAttribute(terraformAttribute *string) *[]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberListAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetNumberMapAttribute` <a name="GetNumberMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute"></a>

```go
func GetNumberMapAttribute(terraformAttribute *string) *map[string]*f64
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getNumberMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringAttribute` <a name="GetStringAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute"></a>

```go
func GetStringAttribute(terraformAttribute *string) *string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `GetStringMapAttribute` <a name="GetStringMapAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute"></a>

```go
func GetStringMapAttribute(terraformAttribute *string) *map[string]*string
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.getStringMapAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `InstanceFqn` <a name="InstanceFqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn"></a>

```go
func InstanceFqn(key interface{}) *string
```

Address of one instance of this data source when it was created with `forEach` or `count`, usable wherever an `fqn` is, e.g. to reach an attribute of that instance with `Fn.lookupNested(res.instanceFqn("key"), ["attr"])`, which renders `data.type.id["key"].attr`. `Fn.lookupNested(res.fqn, ["key", "attr"])` would render `data.type.id.key.attr`, which Terraform rejects for `for_each`.

###### `key`<sup>Required</sup> <a name="key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.instanceFqn.parameter.key"></a>

- *Type:* interface{}

the `for_each` key (string) or `count` index (number);

may be a
token, in which case it renders as `data.type.id[<expression>]`

---

##### `InterpolationForAttribute` <a name="InterpolationForAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute"></a>

```go
func InterpolationForAttribute(terraformAttribute *string) IResolvable
```

###### `terraformAttribute`<sup>Required</sup> <a name="terraformAttribute" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.interpolationForAttribute.parameter.terraformAttribute"></a>

- *Type:* *string

---

##### `ResetAccountId` <a name="ResetAccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetAccountId"></a>

```go
func ResetAccountId()
```

##### `ResetId` <a name="ResetId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.resetId"></a>

```go
func ResetId()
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

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

datanewrelicnrqlalertconditiontemplate.DataNewrelicNrqlAlertConditionTemplate_IsConstruct(x interface{}) *bool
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

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isConstruct.parameter.x"></a>

- *Type:* interface{}

Any object.

---

##### `IsTerraformElement` <a name="IsTerraformElement" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

datanewrelicnrqlalertconditiontemplate.DataNewrelicNrqlAlertConditionTemplate_IsTerraformElement(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformElement.parameter.x"></a>

- *Type:* interface{}

---

##### `IsTerraformDataSource` <a name="IsTerraformDataSource" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

datanewrelicnrqlalertconditiontemplate.DataNewrelicNrqlAlertConditionTemplate_IsTerraformDataSource(x interface{}) *bool
```

###### `x`<sup>Required</sup> <a name="x" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.isTerraformDataSource.parameter.x"></a>

- *Type:* interface{}

---

##### `GenerateConfigForImport` <a name="GenerateConfigForImport" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

datanewrelicnrqlalertconditiontemplate.DataNewrelicNrqlAlertConditionTemplate_GenerateConfigForImport(scope Construct, importToId *string, importFromId *string, provider TerraformProvider) ImportableResource
```

Generates CDKTN code for importing a DataNewrelicNrqlAlertConditionTemplate resource upon running "cdktn plan <stack-name>".

###### `scope`<sup>Required</sup> <a name="scope" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.scope"></a>

- *Type:* github.com/aws/constructs-go/constructs/v10.Construct

The scope in which to define this construct.

---

###### `importToId`<sup>Required</sup> <a name="importToId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importToId"></a>

- *Type:* *string

The construct id used in the generated config for the DataNewrelicNrqlAlertConditionTemplate to import.

---

###### `importFromId`<sup>Required</sup> <a name="importFromId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.importFromId"></a>

- *Type:* *string

The id of the existing DataNewrelicNrqlAlertConditionTemplate that should be imported.

Refer to the {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#import | import section} in the documentation of this resource for the id to use

---

###### `provider`<sup>Optional</sup> <a name="provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.generateConfigForImport.parameter.provider"></a>

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

? Optional instance of the provider where the DataNewrelicNrqlAlertConditionTemplate to import is found.

---

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node">Node</a></code> | <code>github.com/aws/constructs-go/constructs/v10.Node</code> | The tree node. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack">CdktfStack</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn">Fqn</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId">FriendlyUniqueId</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments">TerraformMetaArguments</a></code> | <code>*map[string]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType">TerraformResourceType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata">TerraformGeneratorMetadata</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn">DependsOn</a></code> | <code>*[]*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name">Name</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version">Version</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput">AccountIdInput</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput">EntityDomainInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput">EntityTypeInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput">IdInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput">KeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput">StandardKeyInput</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId">AccountId</a></code> | <code>*f64</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain">EntityDomain</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType">EntityType</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id">Id</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key">Key</a></code> | <code>*string</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey">StandardKey</a></code> | <code>*string</code> | *No description.* |

---

##### `Node`<sup>Required</sup> <a name="Node" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.node"></a>

```go
func Node() Node
```

- *Type:* github.com/aws/constructs-go/constructs/v10.Node

The tree node.

---

##### `CdktfStack`<sup>Required</sup> <a name="CdktfStack" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.cdktfStack"></a>

```go
func CdktfStack() TerraformStack
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformStack

---

##### `Fqn`<sup>Required</sup> <a name="Fqn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.fqn"></a>

```go
func Fqn() *string
```

- *Type:* *string

---

##### `FriendlyUniqueId`<sup>Required</sup> <a name="FriendlyUniqueId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.friendlyUniqueId"></a>

```go
func FriendlyUniqueId() *string
```

- *Type:* *string

---

##### `TerraformMetaArguments`<sup>Required</sup> <a name="TerraformMetaArguments" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformMetaArguments"></a>

```go
func TerraformMetaArguments() *map[string]interface{}
```

- *Type:* *map[string]interface{}

---

##### `TerraformResourceType`<sup>Required</sup> <a name="TerraformResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformResourceType"></a>

```go
func TerraformResourceType() *string
```

- *Type:* *string

---

##### `TerraformGeneratorMetadata`<sup>Optional</sup> <a name="TerraformGeneratorMetadata" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.terraformGeneratorMetadata"></a>

```go
func TerraformGeneratorMetadata() TerraformProviderGeneratorMetadata
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProviderGeneratorMetadata

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.count"></a>

```go
func Count() interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.dependsOn"></a>

```go
func DependsOn() *[]*string
```

- *Type:* *[]*string

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.forEach"></a>

```go
func ForEach() ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.lifecycle"></a>

```go
func Lifecycle() TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.provider"></a>

```go
func Provider() TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Name`<sup>Required</sup> <a name="Name" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.name"></a>

```go
func Name() *string
```

- *Type:* *string

---

##### `Version`<sup>Required</sup> <a name="Version" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.version"></a>

```go
func Version() *f64
```

- *Type:* *f64

---

##### `AccountIdInput`<sup>Optional</sup> <a name="AccountIdInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountIdInput"></a>

```go
func AccountIdInput() *f64
```

- *Type:* *f64

---

##### `EntityDomainInput`<sup>Optional</sup> <a name="EntityDomainInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomainInput"></a>

```go
func EntityDomainInput() *string
```

- *Type:* *string

---

##### `EntityTypeInput`<sup>Optional</sup> <a name="EntityTypeInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityTypeInput"></a>

```go
func EntityTypeInput() *string
```

- *Type:* *string

---

##### `IdInput`<sup>Optional</sup> <a name="IdInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.idInput"></a>

```go
func IdInput() *string
```

- *Type:* *string

---

##### `KeyInput`<sup>Optional</sup> <a name="KeyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.keyInput"></a>

```go
func KeyInput() *string
```

- *Type:* *string

---

##### `StandardKeyInput`<sup>Optional</sup> <a name="StandardKeyInput" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKeyInput"></a>

```go
func StandardKeyInput() *string
```

- *Type:* *string

---

##### `AccountId`<sup>Required</sup> <a name="AccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.accountId"></a>

```go
func AccountId() *f64
```

- *Type:* *f64

---

##### `EntityDomain`<sup>Required</sup> <a name="EntityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityDomain"></a>

```go
func EntityDomain() *string
```

- *Type:* *string

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.entityType"></a>

```go
func EntityType() *string
```

- *Type:* *string

---

##### `Id`<sup>Required</sup> <a name="Id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.id"></a>

```go
func Id() *string
```

- *Type:* *string

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.key"></a>

```go
func Key() *string
```

- *Type:* *string

---

##### `StandardKey`<sup>Required</sup> <a name="StandardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.standardKey"></a>

```go
func StandardKey() *string
```

- *Type:* *string

---

#### Constants <a name="Constants" id="Constants"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType">TfResourceType</a></code> | <code>*string</code> | *No description.* |

---

##### `TfResourceType`<sup>Required</sup> <a name="TfResourceType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplate.property.tfResourceType"></a>

```go
func TfResourceType() *string
```

- *Type:* *string

---

## Structs <a name="Structs" id="Structs"></a>

### DataNewrelicNrqlAlertConditionTemplateConfig <a name="DataNewrelicNrqlAlertConditionTemplateConfig" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig"></a>

#### Initializer <a name="Initializer" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.Initializer"></a>

```go
import "github.com/cdktn-io/cdktn-provider-newrelic-go/newrelic/v17/datanewrelicnrqlalertconditiontemplate"

&datanewrelicnrqlalertconditiontemplate.DataNewrelicNrqlAlertConditionTemplateConfig {
	Connection: interface{},
	Count: interface{},
	DependsOn: *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable,
	ForEach: github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator,
	Lifecycle: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle,
	Provider: github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider,
	Provisioners: *[]interface{},
	EntityDomain: *string,
	EntityType: *string,
	Key: *string,
	StandardKey: *string,
	AccountId: *f64,
	Id: *string,
}
```

#### Properties <a name="Properties" id="Properties"></a>

| **Name** | **Type** | **Description** |
| --- | --- | --- |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection">Connection</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count">Count</a></code> | <code>interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn">DependsOn</a></code> | <code>*[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach">ForEach</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle">Lifecycle</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider">Provider</a></code> | <code>github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners">Provisioners</a></code> | <code>*[]interface{}</code> | *No description.* |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain">EntityDomain</a></code> | <code>*string</code> | The domain of the entities the standard applies to, e.g. `INFRA`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType">EntityType</a></code> | <code>*string</code> | The type of the entities the standard applies to, e.g. `HOST`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key">Key</a></code> | <code>*string</code> | The template's key, unique within the standard, e.g. `infrastructure_agent`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey">StandardKey</a></code> | <code>*string</code> | The standard's key, unique within the entity type, e.g. `cpu_usage`. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId">AccountId</a></code> | <code>*f64</code> | The New Relic account ID to read the standard in. |
| <code><a href="#@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id">Id</a></code> | <code>*string</code> | Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id \| DataNewrelicNrqlAlertConditionTemplate#id}. |

---

##### `Connection`<sup>Optional</sup> <a name="Connection" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.connection"></a>

```go
Connection interface{}
```

- *Type:* interface{}

---

##### `Count`<sup>Optional</sup> <a name="Count" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.count"></a>

```go
Count interface{}
```

- *Type:* interface{}

---

##### `DependsOn`<sup>Optional</sup> <a name="DependsOn" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.dependsOn"></a>

```go
DependsOn *[]ITerraformDependable
```

- *Type:* *[]github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformDependable

---

##### `ForEach`<sup>Optional</sup> <a name="ForEach" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.forEach"></a>

```go
ForEach ITerraformIterator
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.ITerraformIterator

---

##### `Lifecycle`<sup>Optional</sup> <a name="Lifecycle" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.lifecycle"></a>

```go
Lifecycle TerraformResourceLifecycle
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformResourceLifecycle

---

##### `Provider`<sup>Optional</sup> <a name="Provider" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provider"></a>

```go
Provider TerraformProvider
```

- *Type:* github.com/open-constructs/cdk-terrain-go/cdktn.TerraformProvider

---

##### `Provisioners`<sup>Optional</sup> <a name="Provisioners" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.provisioners"></a>

```go
Provisioners *[]interface{}
```

- *Type:* *[]interface{}

---

##### `EntityDomain`<sup>Required</sup> <a name="EntityDomain" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityDomain"></a>

```go
EntityDomain *string
```

- *Type:* *string

The domain of the entities the standard applies to, e.g. `INFRA`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_domain | DataNewrelicNrqlAlertConditionTemplate#entity_domain}

---

##### `EntityType`<sup>Required</sup> <a name="EntityType" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.entityType"></a>

```go
EntityType *string
```

- *Type:* *string

The type of the entities the standard applies to, e.g. `HOST`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#entity_type | DataNewrelicNrqlAlertConditionTemplate#entity_type}

---

##### `Key`<sup>Required</sup> <a name="Key" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.key"></a>

```go
Key *string
```

- *Type:* *string

The template's key, unique within the standard, e.g. `infrastructure_agent`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#key | DataNewrelicNrqlAlertConditionTemplate#key}

---

##### `StandardKey`<sup>Required</sup> <a name="StandardKey" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.standardKey"></a>

```go
StandardKey *string
```

- *Type:* *string

The standard's key, unique within the entity type, e.g. `cpu_usage`.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#standard_key | DataNewrelicNrqlAlertConditionTemplate#standard_key}

---

##### `AccountId`<sup>Optional</sup> <a name="AccountId" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.accountId"></a>

```go
AccountId *f64
```

- *Type:* *f64

The New Relic account ID to read the standard in.

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#account_id | DataNewrelicNrqlAlertConditionTemplate#account_id}

---

##### `Id`<sup>Optional</sup> <a name="Id" id="@cdktn/provider-newrelic.dataNewrelicNrqlAlertConditionTemplate.DataNewrelicNrqlAlertConditionTemplateConfig.property.id"></a>

```go
Id *string
```

- *Type:* *string

Docs at Terraform Registry: {@link https://registry.terraform.io/providers/newrelic/newrelic/3.104.2/docs/data-sources/nrql_alert_condition_template#id | DataNewrelicNrqlAlertConditionTemplate#id}.

Please be aware that the id field is automatically added to all resources in Terraform providers using a Terraform provider SDK version below 2.
If you experience problems setting this value it might not be settable. Please take a look at the provider documentation to ensure it should be settable.

---



